function saludar(nombre: string): string {
  return `Hola, ${nombre}`;
}

console.log(saludar("mundo"));

// ════════════════════════════════════════════════════════════════════════════════
// Réplica en TypeScript de csharwarroom_/src/Warroom.App/Program.cs
// ════════════════════════════════════════════════════════════════════════════════

// algo real es aquello que tiene existencia objetiva,
// verdadera o efectiva, independientemente de si lo imaginamos o no

// lo tangible, concreto o comprobable
// verdadero, auténtico, existente, tangible, concreto, verídico

// algo abstracto es un concepto, idea o cualidad que no tiene existencia física ni puede
// tocarse, y que se entiende separando mentalmente sus rasgos esenciales de lo material

// `namespace HelloWorld` + `class Program` → el propio archivo es el módulo.
// En TS no hace falta una clase contenedora: los tipos viven en el nivel superior.

// ───────────────────────────── Interfaces ─────────────────────────────

// se distingue por no tener cuerpo físico ni ubicación
// en el espacio-tiempo, existe como concepto, relación, regla o estructura que se
// comprende mediante el pensamiento
//
// `int` → `number` (TS no distingue enteros de decimales).
// DIFERENCIA de fondo: esta interfaz es ESTRUCTURAL y se BORRA al compilar. Cualquier objeto
// con estos cinco métodos la cumple, aunque no la declare con `implements`.
interface AlgoAbstracto {
  inmaterialidad(): number;
  // no ocupa espacio ni está hecho de materia o energía

  separacionDeLosDetalles(): number;
  // se construye tomando únicamente lo esencial de varios
  // casos y dejando fuera lo irrelevante

  dependenciaUnSoporte(): number;
  // para comunicarse opera o necesita una representación concreta:
  // lenguaje, símbolos, diagramas, código o neuronas

  validezEstructuralLogica(): number;
  // no se comprueba chocando con ello, sino verificando
  // su coherencia interna dentro de un sistema de reglas

  reutilizacionGeneralidad(): number;
  // un mismo concepto abstracto puede aplicarse a infinitos
  // casos particulares sin agotarse ni cambiar de definición
}

// `interface AlgoAbstractoHijo : AlgoAbstracto` → `extends`.
// Acumula los contratos de la interfaz base sin obligación de implementarlos.
interface AlgoAbstractoHijo extends AlgoAbstracto {
  // Sin implementación obligatoria: IGUAL que en C#. Quien implemente AlgoAbstractoHijo
  // debe cumplir también todos los miembros de AlgoAbstracto.

  // Herencia múltiple permitida: IGUAL. `interface Hijo extends A, B, C`.

  // Consistencia de accesibilidad: MÁS PERMISIVO que C#. Una interfaz exportada puede
  // extender una no exportada (verificado con tsc 7.1).

  // Ocultamiento de miembros (`new`): NO EXISTE. Si el hijo redeclara un miembro del padre,
  // su tipo debe ser COMPATIBLE (puede estrecharlo, no cambiarlo). Cambiar el tipo de
  // retorno de number a string es el error TS2430.

  // Implementación por defecto (C# 8): NO EXISTE. Una interfaz de TS no lleva código;
  // para compartir comportamiento se usa una clase base, un mixin o una función libre.

  // Sin ciclos de herencia: IGUAL. `interface Ciclo extends Ciclo {}` es el error TS2310.
}

// Algo real se distingue por existir con independencia de quien lo piense:
// otros pueden verificarlo, produce efectos y resiste a la fantasía.
interface AlgoReal {
  independencia(): number;
  // sigue existiendo aunque no lo estés mirando o pensando en este momento

  verificabilidadIntersubjetiva(): number;
  // otras personas pueden observarlo, medirlo o coincidir en su existencia
  // bajo condiciones parecidas

  efectosConsecuencias(): number;
  // interactúa con los demás, deja huella y produce resultados
  // (no es solo un deseo o una ilusión pasajera)

  continuidadCambio(): number;
  // mantiene cierta identidad o estructura base,
  // pero también puede transformarse con el tiempo

  resistenciaFantasia(): number;
  // no cambia a voluntad por capricho mental; si chocas con ello, responde
}

// ───────────────────────────── Clases ─────────────────────────────

// Las clases en C# gobiernan el estado, la memoria en el heap y la cadena de herencia.
// En TS (JavaScript) las clases gobiernan el estado y la herencia, pero la memoria NO:
//
// stack → metódico, estricto, ordenado y delgado; LIFO (Last In, First Out).
//   En JS solo guarda los marcos de llamada. Un desbordamiento lanza
//   "RangeError: Maximum call stack size exceeded" (equivale a StackOverflow).
// heap → dinámico. En JS TODO objeto vive en el heap (no hay `struct` ni tipos valor) y lo
//   limpia el recolector de basura del motor (V8), igual que el GC de .NET.
class Clase1 {
  // Herencia simple: IGUAL. Una clase solo puede extender una clase base (`extends`),
  // pero puede implementar muchas interfaces (`implements A, B`).

  // Sin ciclos: IGUAL. Una clase no puede extenderse a sí misma.

  // Clases abstract: IGUAL. No se pueden instanciar con `new` (TS2511); pueden mezclar
  // campos, constructor, métodos concretos y miembros abstract que la primera subclase no
  // abstracta debe implementar. OJO: es una regla del compilador; en ejecución es una clase normal.

  // Sellado y estático: NO EXISTEN `sealed` ni `static class`. Truco: un constructor `private`
  // impide heredar. Para "solo miembros estáticos" se usa un módulo con funciones exportadas.

  // Polimorfismo (virtual, override, new): TODO método es virtual; `override` existe (y se
  // vuelve obligatorio con `noImplicitOverride`). `new` para ocultar NO EXISTE: aunque la
  // variable sea del tipo base, siempre se llama al método del objeto real.

  // Consistencia de accesibilidad: `public`, `protected` y `private` solo los revisa el
  // compilador; `#campo` es privacidad real en ejecución. No existe `internal`: lo más
  // parecido es no exportar.

  // Constructores y orden de arranque: hay UN solo constructor. En una clase derivada hay que
  // llamar a `super(...)` antes de usar `this`; los inicializadores de campos de la derivada
  // corren justo después de `super(...)`. DIFERENCIA: si la derivada no declara constructor,
  // usa automáticamente el de la base con los mismos parámetros (en C# no se hereda).

  // Estado, identidad y liberación: los objetos se comparan por REFERENCIA (`===`) y no hay
  // `record` con igualdad por valor. Liberar recursos: `using` + `Symbol.dispose`
  // (equivalente a IDisposable) y `await using` + `Symbol.asyncDispose` (IAsyncDisposable).
}

// ───────────────────────────── ObraArte ─────────────────────────────

// `abstract class ObraArte` → `abstract class`: aquí la traducción es casi directa.
abstract class ObraArte {
  // `decimal` no existe en JavaScript: `number` es un double de 64 bits (como `double`).
  // Para dinero real se usan centavos en un entero, `bigint` o una librería decimal.
  precio: number = 0;            // `public decimal precio = 0;`
  nombre: string = "";           // `public string nombre { get; set; } = string.Empty;`
  autor: string = "";            // `public string autor { get; set; } = string.Empty;`

  // C# CS8050: una propiedad abstracta no puede tener inicializador.
  // En TS pasa lo mismo: `abstract apreciacion: string = ""` es el error TS1267.
  //
  // `public abstract string Apreciacion { get; set; }` → accesores abstractos.
  abstract get apreciacion(): string;
  abstract set apreciacion(valor: string);

  // `public override string ToString()` → `toString()`. `{precio:F2}` → `toFixed(2)`.
  toString(): string {
    return `El autor ${this.autor} creo la obra ${this.nombre}: ${this.precio.toFixed(2)}`;
  }

  // `public ObraArte() { }` → constructor vacío (se podría omitir, igual que en C#).
  constructor() {}
}

// las clases abstractas no están obligadas a implementar nada de otra clase abstracta
// → IGUAL en TS.
abstract class ObraArteAbstracta extends ObraArte {
  // la apreciación es abstracta para obras tangibles o no tangibles
  //
  // `throw new NotImplementedException()` → no existe esa excepción: se lanza un `Error`.
  override get apreciacion(): string { throw new Error("Not implemented"); }
  override set apreciacion(_valor: string) { throw new Error("Not implemented"); }
}

class ObraArteNoAbstracta extends ObraArte {
  override get apreciacion(): string { throw new Error("Not implemented"); }
  override set apreciacion(_valor: string) { throw new Error("Not implemented"); }
}

// `public static void Main(string[] args)` → no existe un Main: el código de nivel superior
// del módulo se ejecuta al cargarlo. Los argumentos se leen con `process.argv` en Node.

// C# CS1955: `ObraArte obraArte = ObraArteAbstracta();` (usar un tipo como método).
// En TS: llamar a una clase sin `new` es el error TS2348, e instanciar con `new` una clase
// abstracta es el error TS2511.

// Sí se puede instanciar, porque ObraArteNoAbstracta NO es abstracta.
const obraArte: ObraArte = new ObraArteNoAbstracta();
