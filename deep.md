# Deep · Herencia, subtipado y el diamante en TypeScript

> Complemento de `csharwarroom_/deep.md`. Verificado con tsc 7.1.

## 1 · La teoría: la herencia junta dos cosas distintas

Cook, Hill y Canning, *Inheritance Is Not Subtyping* (1990).

| Pieza | Qué significa | En TypeScript |
|---|---|---|
| Subtipado | "se puede usar donde se espera X" | `implements`, o simplemente tener la misma forma |
| Herencia de implementación | "recibo el estado y el código de X" | `extends` sobre una sola clase |

Lo que cambia respecto a C#:

- El subtipado es **estructural**: un objeto es `ObraArte` si tiene sus miembros, aunque no lo declare. Separa las dos piezas todavía más que C#, porque puedes ser subtipo de algo sin heredar nada.
- `extends` sigue juntando las dos cosas: te da el código y el estado de la base, y además te convierte en subtipo.
- La regla de C# se mantiene: puedes ser muchas cosas (`implements A, B, C`), pero solo heredas el estado de una (`extends Base`).

Liskov y Wing, *A Behavioral Notion of Subtyping* (1994): el compilador solo revisa la forma. Que una `Pintura` se comporte de verdad como una `ObraArte` lo tienes que garantizar tú.

## 2 · El problema del diamante

```text
        ObraArte
        /      \
   Pintura    Novela      ambas redefinen toString()
        \      /
         Mixta            ¿quién gana? ¿cuántas copias del estado?
```

| Caso | Qué pasa en TypeScript |
|---|---|
| Dos clases base | No se puede: `extends` admite una sola clase. No hay diamante de estado. |
| Dos interfaces con el mismo método y el mismo tipo | Se fusionan: una sola implementación sirve para las dos. |
| Dos interfaces con el mismo nombre pero tipos distintos | Error TS2320: la interfaz no puede extender las dos a la vez. |
| Mixins (funciones que devuelven `class extends Base`) | La cadena es lineal: gana el último mixin que se aplica. |

Ejemplo de mixins:

```ts
const Mixta = ConNovela(ConPintura(ObraArte));
String(new Mixta()); // "novela": gana la capa exterior
```

Así queda la comparación:

- C++ lo resuelve con herencia `virtual`.
- Python lo resuelve con la linealización C3 (MRO).
- TypeScript, igual que C#, evita el diamante de estado porque solo permite una clase base. Cuando hace falta combinar comportamiento, los mixins aplican una linealización manual: **tú decides el orden** al anidar las llamadas.
- El prototipo de JavaScript es una sola cadena, así que nunca hay dos copias del estado.

## 3 · En la memoria: cómo es un objeto en V8

En C# los campos de la base son un **prefijo** de los de la derivada y la vtable también. Una llamada virtual es leer la MethodTable y saltar a un slot fijo.

JavaScript no tiene layout fijo ni vtable. V8 (el motor de Node y Chrome) los **reconstruye en tiempo de ejecución**:

```text
  objeto Pintura
  [ Map* (hidden class) ][ precio ][ nombre ][ autor ][ tecnica ]
         │                └──── de ObraArte ────┘  └ de Pintura
         ▼
  "shape": qué campos hay y en qué posición

  métodos: NO están en el objeto, sino en la cadena de prototipos
  a ──► Pintura.prototype ──► ObraArte.prototype ──► Object.prototype
```

| Concepto | C# (CLR) | TypeScript (V8) |
|---|---|---|
| Cabecera del objeto | object header + MethodTable* | Map* (hidden class o "shape") |
| Campos de la base como prefijo | sí, por el compilador | en la práctica sí, porque el constructor de la base asigna primero (`super()`) |
| Dónde están los métodos | vtable con slots fijos | objetos prototipo encadenados |
| Llamada a un método | MethodTable → slot fijo | búsqueda en la cadena, acelerada con *inline caches* |
| Convertir a la base | gratis, misma dirección | gratis: es el mismo objeto (los tipos de TS se borran) |
| ¿El layout puede cambiar? | no | sí: agregar un campo después crea otro Map |

Verificado con `node --allow-natives-syntax`:

- Dos `Pintura` creadas igual comparten Map (`%HaveSameMap` → `true`).
- `Pintura` y `ObraArte` tienen Maps distintos.
- Agregar `c.extra = 1` a una sola instancia le cambia el Map, y el código que la toca deja de ser rápido.
- `toString` no está en el objeto: vive en el prototipo.

Consecuencias prácticas:

- Inicializa **todos** los campos en el constructor y siempre en el mismo orden. Así todas las instancias comparten shape y las *inline caches* se mantienen rápidas (monomórficas).
- Si una llamada ve muchos shapes distintos se vuelve megamórfica. Es el equivalente lento de perder la devirtualización del JIT de .NET.
- No hay *thunks* ni ajuste de `this` como en C++: solo existe una cadena de prototipos.
