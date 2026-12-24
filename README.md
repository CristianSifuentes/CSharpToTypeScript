<div align="center">

# 🔷 CSharpToTypeScript

**De C# a TypeScript, concepto por concepto: qué se conserva, qué cambia, qué desaparece y qué aparece.**

<p>
  <img alt="C# 15 / .NET 11" src="https://img.shields.io/badge/C%23-15%20·%20.NET%2011-512BD4?style=for-the-badge&logo=dotnet&logoColor=white">
  <img alt="TypeScript 7.0" src="https://img.shields.io/badge/TypeScript-7.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
  <img alt="Node 26" src="https://img.shields.io/badge/Node-26-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white">
  <img alt="Idioma: español" src="https://img.shields.io/badge/idioma-espa%C3%B1ol-235A97?style=for-the-badge">
</p>

[Contexto](CONTEXTO.md) · [El método](#el-método) · [Las cinco preguntas](#las-cinco-preguntas) · [Repo hermano](https://github.com/CristianSifuentes/CSharpToRust)

</div>

---

## Qué es

Un cuaderno de aprendizaje para **interiorizar conceptos de C# y reconstruirlos en TypeScript**, sin calcar sintaxis.

C# y TypeScript los diseñó la misma persona, **Anders Hejlsberg**, y en la superficie se parecen muchísimo. Esa es la trampa: es fácil escribir "C# con sintaxis de TypeScript". En el fondo son opuestos:

- C# es **nominal**, y sus tipos existen en ejecución.
- TypeScript es **estructural**, y sus tipos **se borran** al compilar. Corre sobre JavaScript, un runtime de prototipos heredero de Self y Smalltalk.

> 📖 **Empieza por [CONTEXTO.md](CONTEXTO.md)**. Ahí están los dos maestros del repo: **Alan Kay** (lo que vio en una célula y por qué los mensajes importan más que las clases) y **Kim Jung-gi** (dibujar de memoria: entender la forma en vez de copiar el dibujo).

```text
        C#  ──────────────▶  concepto  ──────────────▶  TypeScript
   tipos nominales               ⟨ la forma 3D ⟩            tipos estructurales
   tipos en ejecución                                        tipos borrados
   jerarquía de records                                      uniones discriminadas
   Task · Channel<T>                                         Promise · Worker/postMessage
```

## El método

1. **Observar la forma.** Leer el C# original y escribir su *intención* en una frase.
2. **Cerrar la referencia.** Escribir el TypeScript sin mirar el C#.
3. **Dejar que el compilador revise el volumen** con `strict` activado.
4. **Comparar las proyecciones.** C# y TypeScript lado a lado, respondiendo las cinco preguntas.
5. **Cambiar la lente.** El mismo concepto en [CSharpToRust](https://github.com/CristianSifuentes/CSharpToRust).

## Las cinco preguntas

| | Pregunta | Ejemplo |
|---|---|---|
| ✅ | **¿Qué se conserva?** | `async`/`await`, `using` (con `Symbol.dispose`) |
| 🔄 | **¿Qué cambia de forma?** | jerarquía de `record` → unión discriminada + `never` |
| ❌ | **¿Qué desaparece?** | tipos en ejecución, sobrecarga real, `struct`, sintaxis de consulta LINQ |
| ✨ | **¿Qué aparece?** | tipos estructurales, literales, de plantilla, condicionales y mapeados; `Proxy` |
| 🧬 | **¿Dónde queda respecto de Kay?** | ¿acerca el código a "células que se envían mensajes"? |

## Requisitos

```bash
node --version      # 26.x
npx tsc --version   # 7.0 (TypeScript nativo)
dotnet --version    # 11.0.x, para correr los originales de C#
```

## Fuentes de C#

Los conceptos salen de los repos de C# del autor: `CSharp1` … `CSharp15` (una demo por versión del lenguaje), `CSharpTree`, `OrganismoCSharp`, `SOLID` y los proyectos AutoShop (`Intermediate-programming`, `advanced-programming`).

## Repos relacionados

- [CSharpToRust](https://github.com/CristianSifuentes/CSharpToRust): el mismo ejercicio con otra lente.
- [TypescriptLabs](https://github.com/CristianSifuentes/TypescriptLabs): atlas de la evolución de TypeScript, versión a versión.
- [TypeSpaghetti](https://github.com/CristianSifuentes/TypeSpaghetti): el sistema de tipos en seis niveles.

---

<div align="center">

*El dibujo de memoria no es memoria de dibujos: es comprensión de formas.*

</div>
