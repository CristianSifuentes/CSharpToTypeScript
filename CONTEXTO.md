# 細胞 · Lo que Alan Kay vio en una célula — de C# a TypeScript

> Documento de contexto del repo **CSharpToTypeScript**. Tiene dos maestros: **Alan Kay** (qué es un objeto) y **Kim Jung-gi** (cómo se internaliza una forma). Antes de traducir una sola línea de C# a TypeScript, fijamos la idea que da origen a los objetos.
> En este repo cada concepto se traslada con la misma pregunta: **¿qué se conserva, qué cambia y qué deja de existir?**

---

## 1. La idea original

Alan Kay estudió **matemáticas y biología molecular** en la Universidad de Colorado (licenciatura de 1966) antes de llegar a la computación. En Utah y luego en Xerox PARC diseñó **Smalltalk** y acuñó el término *programación orientada a objetos*. Su modelo mental no era una máquina de engranajes, sino un **tejido vivo**:

| Biología | Software según Kay | Qué protege |
|---|---|---|
| **Célula**: unidad autónoma con su propio metabolismo | **Objeto**: estado y proceso propios | la autonomía |
| **Membrana** semipermeable con **receptores** | **Encapsulación** con una interfaz de mensajes | el interior |
| **Señales químicas** que un receptor interpreta | **Paso de mensajes**: el receptor decide qué hacer | el acoplamiento débil |
| Billones de células **sin CPU central** | **Descentralización** | la escala |
| Un tejido sobrevive a la muerte de células sueltas | **Tolerancia a fallos parciales** | la resiliencia |
| La célula decide *en el momento* cómo responder | **Enlace tardío** (*late binding*) | la evolución del sistema |

> Precisión biológica: la membrana no es *impermeable*, es **selectivamente permeable**. Deja pasar solo lo que tiene un canal o un receptor que lo reconozca. Esa es justamente la metáfora correcta de una interfaz: no un muro, sino una **aduana**.

Kay resumió más tarde que la gran idea no eran los objetos, sino los **mensajes**. Para él, la POO se reduce a tres cosas: mensajería, retención y protección local del estado, y enlace tardío extremo de todo. La herencia y las jerarquías de clases, que dominaron C++, Java y C#, **no figuran en esa definición**.

### Su herencia hoy
- **Microservicios**: cada servicio con su propia base de datos, comunicado solo por la red.
- **Modelo de actores**: Erlang/OTP ("*let it crash*"), Akka, y en .NET **Orleans** (actores virtuales) y Akka.NET.
- **Internet**: nodos autónomos y enrutamiento que tolera fallos.
- **La Web misma**: cada pestaña, cada *worker* y cada `iframe` es una célula con memoria propia que se comunica con `postMessage`.

---

## 2. Por qué esta idea es el mejor punto de partida para C# → TypeScript

Los dos lenguajes salieron de la misma mano: **Anders Hejlsberg** diseñó C# y TypeScript. Por eso la superficie se parece tanto (clases, interfaces, genéricos, `async`/`await`), y por eso el contraste es tan instructivo. Debajo de TypeScript no hay una máquina virtual tipada como el CLR, sino **JavaScript**, cuyo modelo de objetos por **prototipos** viene de **Self**, un descendiente directo de Smalltalk. En ejecución, TypeScript está **más cerca de Kay que C#**; en compilación, sus tipos son una **descripción** de las formas, no una ley.

| Eje de Kay | C# | TypeScript | ¿Más cerca de Kay? |
|---|---|---|---|
| **Célula** | `class` | `class` (azúcar sobre prototipos) u objeto literal | ≈ |
| **Membrana** | `private` real, verificado por el CLR | `private` **solo en compilación** (se borra); `#campo` es privacidad **real** en ejecución | ≈ (usa `#`) |
| **Receptores** | `interface` **nominal**: hay que declarar `: IFoo` | `interface` **estructural**: basta con tener la forma | **TS** ✦ (sin pedir permiso, como en Smalltalk) |
| **Herencia** | una base + interfaces | `extends` una base + `implements`, más mixins | ≈ |
| **Mensajes** | llamada a método; `Channel<T>`; Orleans | llamada a método; `postMessage` entre *workers* con **memoria aislada** | **TS** ✦ (los workers son células de verdad) |
| **Protocolo cerrado** | jerarquías cerradas y uniones (C# 15) + `switch` | **uniones discriminadas** + chequeo de exhaustividad con `never` | ≈ |
| **Enlace tardío** | `virtual`; `dynamic` y reflexión opcionales | **todo** es despacho dinámico en ejecución; el objeto se puede modificar en vivo | **TS** ✦✦ |
| **"No entiendo este mensaje"** | `DynamicObject.TryInvokeMember` | `Proxy` con trampa `get`, el `doesNotUnderstand:` de Smalltalk | **TS** ✦ |
| **Concurrencia** | hilos con memoria compartida + `lock` | un hilo por célula (*event loop*); paralelismo con *workers* sin memoria compartida (salvo `SharedArrayBuffer`) | **TS** ✦ |
| **Muere una célula, vive el tejido** | excepción no capturada en un hilo → el proceso cae | un *worker* que falla emite `error` y el principal sigue si lo escucha; las promesas rechazadas se aíslan con `catch` | ≈ |
| **Fin de vida** | GC + `IDisposable`/`using` | GC + `using`/`Symbol.dispose` (TS 5.2, *explicit resource management*): casi idéntico a C# | ≈ |
| **Garantías del compilador** | tipos nominales que **existen en ejecución** (reflexión, `is`) | tipos **borrados**: en ejecución no queda nada; validar en la frontera (por ejemplo, con un esquema) | **C#** ✦ |

**Lectura:** C# y TypeScript son gemelos en la superficie y opuestos en el fondo. C# es nominal y sus tipos sobreviven a la compilación. TypeScript es estructural y sus tipos se borran, pero corre sobre un runtime dinámico, heredero de Smalltalk, donde **todo mensaje se resuelve en el último momento**. Traducir de C# a TS es pasar de un reloj de precisión a un tejido vivo con un mapa encima.

---

## 3. La misma célula, dos membranas

**C#**:

```csharp
public abstract record Senal;
public sealed record Glucosa(double Cantidad) : Senal;
public sealed record Apoptosis : Senal;

public abstract class Celula(string nombre)
{
    private double _atp = 100;
    public string Nombre { get; } = nombre;
    public double Atp => _atp;
    public void Recibir(Senal s) => _atp = s switch
    {
        Glucosa g => _atp + g.Cantidad * 30,
        Apoptosis => 0,
        _ => throw new ArgumentOutOfRangeException(nameof(s)),
    };
    public abstract string CumplirFuncion();
}

public sealed class Neurona(string nombre) : Celula(nombre)
{
    public override string CumplirFuncion() => "transmitir impulsos";
}
```

**TypeScript**:

```ts
type Senal =
  | { tipo: 'glucosa'; cantidad: number }
  | { tipo: 'apoptosis' };

abstract class Celula {
  #atp = 100;                         // membrana real: inaccesible incluso en ejecución
  readonly nombre: string;
  constructor(nombre: string) { this.nombre = nombre; }
  get atp(): number { return this.#atp; }
  recibir(s: Senal): void {
    switch (s.tipo) {
      case 'glucosa': this.#atp += s.cantidad * 30; break;
      case 'apoptosis': this.#atp = 0; break;
      default: { const nunca: never = s; throw new Error(`Señal desconocida: ${JSON.stringify(nunca)}`); }
    }
  }
  abstract cumplirFuncion(): string;
}

class Neurona extends Celula {
  cumplirFuncion(): string { return 'transmitir impulsos'; }
}

// Tipado estructural: cualquier cosa con la forma correcta "es" un receptor; no hay que declararlo.
const receptor: { cumplirFuncion(): string } = new Neurona('n1');
```

| Qué observar | C# | TypeScript |
|---|---|---|
| Privacidad | `private`, que se respeta en ejecución | `#atp`; un `private atp` se podría leer con `(c as any).atp` |
| Protocolo de mensajes | jerarquía de `record` + `switch` | unión discriminada + `never` para exhaustividad |
| "Ser un receptor" | declarar la interfaz (nominal) | tener la forma (estructural) |
| ¿Qué queda en ejecución? | tipos, metadatos y reflexión | solo el JavaScript; los tipos se borraron |

### El mensaje que nadie entiende

En Smalltalk, un objeto que recibe un mensaje desconocido recibe a su vez `doesNotUnderstand:` y **decide qué hacer**. En TypeScript, `Proxy` recupera esa capacidad:

```ts
const celulaCuriosa = new Proxy({} as Record<string, () => string>, {
  get: (_objetivo, mensaje) => () => `No entiendo «${String(mensaje)}», pero sigo viva`,
});
console.log(celulaCuriosa.fotosintesis()); // No entiendo «fotosintesis», pero sigo viva
```

En C#, lo más cercano es heredar de `DynamicObject` y usar `dynamic`. Existe, pero va contra la corriente del lenguaje.

---

## 4. Mensajes de verdad: células que no comparten memoria

| | C# | TypeScript (Node / navegador) |
|---|---|---|
| Buzón | `Channel<Senal>` | `MessagePort`; `worker.postMessage(senal)` |
| Célula viva | `Task` que lee el canal | `Worker` / `worker_threads` con su **propio heap** |
| Copia del mensaje | se comparte la referencia (disciplina del programador) | **clonado estructurado**: el receptor recibe una copia, no tu objeto |
| Actor distribuido | **Orleans**, Akka.NET | microservicios por HTTP o colas; Durable Objects en Cloudflare |
| Aislamiento | por convención | **por construcción**: un worker no puede tocar el heap de otro |

---

## 5. Dónde se rompe la metáfora, en cada lenguaje

- **C#**: la herencia profunda reintroduce el "reloj de engranajes". Un cambio en `Celula` se propaga a todas las hijas: es el *problema de la clase base frágil*.
- **TypeScript**: los tipos se borran, así que la membrana de compilación es **un mapa, no un muro**. Un JSON que llega de la red puede mentir. Hay que validar en la frontera, porque `as Senal` no hace nada en ejecución.
- **TypeScript**: el tipado estructural puede confundir células que se parecen. Un `{ id: number }` de cliente y uno de producto son intercambiables, salvo que se usen **marcas nominales** (*branded types*).
- **Ambos**: dentro de un proceso, los "mensajes" siguen siendo llamadas síncronas a menos que se elijan canales, *workers* o actores. La biología de Kay es una **decisión de arquitectura**.

---

## 6. Preguntas guía para cada traducción en este repo

1. **¿Qué se conserva?** La idea viaja intacta (por ejemplo, `async`/`await` y `using`).
2. **¿Qué cambia de forma?** Misma intención, otro mecanismo (por ejemplo, la jerarquía de `record` pasa a ser una unión discriminada).
3. **¿Qué desaparece?** No existe en TypeScript y hay que rediseñar: sobrecarga real de métodos, tipos en ejecución, `struct`, LINQ como sintaxis de consulta.
4. **¿Qué aparece?** TypeScript lo ofrece y C# no: tipos estructurales, tipos literales y de plantilla, tipos condicionales y mapeados, `Proxy`.
5. **¿Dónde queda respecto de Kay?** ¿La traducción acerca o aleja el código de "células que se envían mensajes"?

---

## 7. Material relacionado

**Local**, en `~/Documents/workspace`:
- `NET/OrganismoCSharp`: la célula eucariota en C# 15, con 71 reglas verificadas.
- `NET/EukaryoticCell`
- `NET/lo-que-alan-kay-vio-en-una-celula`: láminas de membrana, mensajes, enlace tardío y organismo.

**En TypeScript**: `TypeScript/TypescriptLabs`, el atlas de versiones, y `TypeScript/TypeSpaghetti`, en especial los niveles de uniones, varianza y marcas nominales.

**Repo hermano**: `Rust/CSharpToRust`, el mismo concepto proyectado con otra lente.

**Para profundizar:**
- Alan Kay, *The Early History of Smalltalk* (1993).
- David Ungar y Randall Smith, *Self: The Power of Simplicity* (1987).
- La especificación de ECMAScript, en particular `Proxy` y el clonado estructurado de HTML.

---

# 筆 · El otro maestro: Kim Jung-gi y el dibujo de memoria

> Kay enseña **qué** mirar: la célula y el mensaje. Kim Jung-gi enseña **cómo** aprender a dibujarlo en cualquier perspectiva sin calcar.

**Kim Jung-gi** (Corea del Sur, 1975–2022) fue ilustrador y dibujante de cómic y manhwa. Entre sus obras están *TLT — Tiger the Long Tail* y el dibujo de *SpyGames*, con guion de Jean-David Morvan. Trabajaba en tinta directa con pincel recargable, estilógrafo o bolígrafo, **sin boceto previo y sin referencias**. Resolvía escenas corales con decenas de personajes, vehículos y arquitectura en perspectivas extremas, incluido el ojo de pez. Saltaba de una zona del papel a otra sin orden aparente y el conjunto mantenía peso, volumen y rotación coherentes. Se le compara a menudo con Katsuhiro Otomo, Katsuya Terada y Moebius.

Su secreto no era la mano, sino la **biblioteca interior**: había estudiado tantas formas en tres dimensiones que podía rotarlas mentalmente y proyectarlas en cualquier ángulo. **No copiaba dibujos: reconstruía volúmenes.**

## La analogía para este repo

| Kim Jung-gi | Aprender TypeScript desde C# |
|---|---|
| La **forma 3D** de una mano, un auto o un edificio | El **concepto**: encapsulación, polimorfismo, ciclo de vida, asincronía |
| La **proyección** en una perspectiva concreta | La **sintaxis** de un lenguaje concreto: C#, TypeScript o Rust |
| **Ojo de pez**: la misma escena deformada por otra lente | La misma idea vista por un sistema de tipos **estructural y borrable** |
| **Calcar** una referencia | Traducir línea a línea. Como TS *se parece* tanto a C#, la tentación de calcar es mayor, y el resultado es "C# con sintaxis de TS" |
| **Dibujar de memoria** | Cerrar el archivo de C# y escribir TypeScript desde el **entendimiento** de la forma |
| **Caos controlado**: saltar por el papel y conservar volumen y rotación | Saltar entre conceptos sin orden lineal y conservar los **invariantes**: las formas de los datos y los estados imposibles que no se pueden escribir |
| **Versatilidad de estilos** (manhwa, cartoon, tradicional, figura libre) | TypeScript admite varios estilos (clases, funciones, tipos a nivel de tipos), y el idiomático no es el de C# |
| **Estudio anatómico** | Estudiar los "huesos" de JavaScript: prototipos, *event loop*, clausuras, borrado de tipos |

## Kay + Kim: un mismo método

- Kay miró una célula y vio un **objeto**. Kim miró un cuerpo y vio **volúmenes que rotan**. Los dos buscaron la estructura bajo la superficie.
- Una vez internalizada la estructura, la superficie es libre.
- **El objetivo de este repo no es tener ejemplos de TypeScript, sino una biblioteca interior.** Cuando un concepto de C# se puede reconstruir en TypeScript *sin mirar*, y se puede decir qué se deformó por la lente, el concepto quedó aprendido.

## El ejercicio "de memoria" (sin boceto)

1. **Observar la forma.** Leer el C# original y escribir en una frase la *intención*, no el código.
2. **Cerrar la referencia.** Escribir el TypeScript sin mirar el C#.
3. **Dejar que el compilador revise el volumen** con `strict` activado. Cada error es una línea de perspectiva incoherente.
4. **Comparar las proyecciones.** Poner C# y TypeScript lado a lado y anotar qué se conservó, qué cambió, qué desapareció y qué apareció (sección 6).
5. **Cambiar la lente.** Repetir el ejercicio desde otra perspectiva: el mismo concepto en el repo hermano **CSharpToRust**.

> *El dibujo de memoria no es memoria de dibujos: es comprensión de formas. Programar en un lenguaje nuevo tampoco es recordar sintaxis: es comprensión de ideas.*
