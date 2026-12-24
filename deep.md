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

## 4 · En el runtime: por qué las interfaces son otro mecanismo

En C#, una clase implementa N interfaces en cualquier orden. Por eso no existe un número de slot global, y CoreCLR usa otro mecanismo: el *Virtual Stub Dispatch*.

En TypeScript **las interfaces no existen en ejecución**. Una llamada a través de una variable de tipo interfaz es la misma búsqueda de propiedad que cualquier otra:

```text
  obra.apreciar()  →  ¿el Map del objeto ya se vio en este punto?  (inline cache)
                       sí → salto directo            no → buscar en la cadena de prototipos
```

| Concepto | C# (CoreCLR) | TypeScript (V8) |
|---|---|---|
| Llamada virtual de clase | MethodTable → slot fijo | búsqueda de propiedad + inline cache |
| Llamada por interfaz | Virtual Stub Dispatch | idéntica: la interfaz se borró |
| De qué depende la velocidad | del tipo de llamada | de cuántos shapes distintos ve ese punto del código |

Lo que en C# depende del tipo de llamada (virtual o por interfaz), en V8 depende del **polimorfismo observado**: 1 shape (monomórfico), de 2 a 4 (polimórfico) o más (megamórfico).

## 5 · C# 8 cambió las reglas: métodos por defecto

| Concepto | C# | TypeScript |
|---|---|---|
| Interfaz con código | desde C# 8 | no: una interfaz solo describe la forma |
| Diamante de métodos por defecto | "implementación más específica"; si es ambigua, CS8705 | no puede ocurrir: no hay código en las interfaces |
| Código compartido | método por defecto | clase base, mixin o función libre |
| Campos de instancia en la interfaz | no | la interfaz declara campos, pero no los guarda: los guarda el objeto |
| `static abstract` (C# 11) | polimorfismo a nivel de tipo (`INumber<T>`) | no existe: `static abstract` es el error TS1243 |

La alternativa en TypeScript es pasar la "clase de tipo" como **valor**:

```ts
interface Numerico<T> { cero(): T; sumar(a: T, b: T): T; }
const Entero: Numerico<number> = { cero: () => 0, sumar: (a, b) => a + b };
function total<T>(N: Numerico<T>, xs: T[]): T { return xs.reduce(N.sumar, N.cero()); }
total(Entero, [1, 2, 3]); // 6 (verificado)
```

Es lo que el compilador de Rust (traits) o el de C# (`static abstract`) hacen implícitamente, aquí escrito a mano.

## 6 · Detalles que suele saber alguien con experiencia

| Detalle | C# | TypeScript |
|---|---|---|
| Implementación explícita | `void IA.M()` y `void IB.M()` con cuerpos distintos | no existe: un objeto tiene una sola propiedad `m` y debe servir para las dos interfaces |
| Varianza | `out`/`in`, solo en interfaces y delegados | estructural e inferida; anotaciones opcionales `in`/`out` (`Caja<in out T>` → TS2322) |
| `List<Pintura>` → `List<ObraArte>` | no | `Pintura[]` → `ObraArte[]` **sí, y es inseguro**: se coló una `Novela` en un `Pintura[]` (verificado) |
| Parámetros de métodos | contravariantes | **bivariantes** en métodos aun con `strict`; contravariantes solo en propiedades de tipo función |
| struct + interfaz | boxing | no hay structs: todo objeto ya está en el heap |
| `sealed` | opt-in; permite devirtualizar | no existe; truco: constructor `private`. V8 optimiza según los shapes observados, no por `sealed` |
| Fragile base class | real | máxima: todo método es virtual y `protected` solo existe al compilar; `noImplicitOverride` ayuda |
| Retornos covariantes (C# 9) | sí | sí: `override crear(): Pintura` sobre `crear(): ObraArte` compila |

Verificado con tsc 7.1:

- Un método `manejar(p: Pintura)` cumple `manejar(o: ObraArte)` sin error.
- La misma firma escrita como propiedad (`manejar: (o: ObraArte) => void`) da el error TS2322.

## 7 · Cómo estudiarlo de forma científica: con experimentos

| Hipótesis de C# | Versión en TypeScript | Cómo medirla |
|---|---|---|
| La llamada virtual es más barata que la de interfaz | no aplica: es el mismo mecanismo | comparar las dos y confirmar que dan igual |
| `sealed` permite devirtualizar | un punto monomórfico se puede incluir en línea | `node --trace-opt --trace-deopt` |
| Un struct se boxea al usarse como interfaz | todo objeto ya está en el heap | `node --expose-gc` + `process.memoryUsage()` |
| Lo monomórfico es más rápido que lo megamórfico | 1 shape contra 8 shapes en el mismo bucle | `performance.now()`, varias corridas |
| Los campos de la base son un prefijo | mismo orden de asignación → mismo Map | `%HaveSameMap` con `--allow-natives-syntax` (sección 3) |

Lecturas propias de TypeScript y V8:

- TypeScript Handbook: "Type Compatibility" (varianza y bivarianza).
- Blog de V8: "Fast properties in V8" y el texto sobre shapes e inline caches.
