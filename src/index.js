"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function saludar(nombre) {
    return `Hola, ${nombre}`;
}
console.log(saludar("mundo"));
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
}
// ───────────────────────────── ObraArte ─────────────────────────────
// `abstract class ObraArte` → `abstract class`: aquí la traducción es casi directa.
class ObraArte {
    // `decimal` no existe en JavaScript: `number` es un double de 64 bits (como `double`).
    // Para dinero real se usan centavos en un entero, `bigint` o una librería decimal.
    precio = 0; // `public decimal precio = 0;`
    nombre = ""; // `public string nombre { get; set; } = string.Empty;`
    autor = ""; // `public string autor { get; set; } = string.Empty;`
    // `public override string ToString()` → `toString()`. `{precio:F2}` → `toFixed(2)`.
    toString() {
        return `El autor ${this.autor} creo la obra ${this.nombre}: ${this.precio.toFixed(2)}`;
    }
    // `public ObraArte() { }` → constructor vacío (se podría omitir, igual que en C#).
    constructor() { }
}
// las clases abstractas no están obligadas a implementar nada de otra clase abstracta
// → IGUAL en TS.
class ObraArteAbstracta extends ObraArte {
    // la apreciación es abstracta para obras tangibles o no tangibles
    //
    // `throw new NotImplementedException()` → no existe esa excepción: se lanza un `Error`.
    get apreciacion() { throw new Error("Not implemented"); }
    set apreciacion(_valor) { throw new Error("Not implemented"); }
}
class ObraArteNoAbstracta extends ObraArte {
    get apreciacion() { throw new Error("Not implemented"); }
    set apreciacion(_valor) { throw new Error("Not implemented"); }
}
// `public static void Main(string[] args)` → no existe un Main: el código de nivel superior
// del módulo se ejecuta al cargarlo. Los argumentos se leen con `process.argv` en Node.
// C# CS1955: `ObraArte obraArte = ObraArteAbstracta();` (usar un tipo como método).
// En TS: llamar a una clase sin `new` es el error TS2348, e instanciar con `new` una clase
// abstracta es el error TS2511.
// Sí se puede instanciar, porque ObraArteNoAbstracta NO es abstracta.
const obraArte = new ObraArteNoAbstracta();
//# sourceMappingURL=index.js.map