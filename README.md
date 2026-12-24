# CSharpToTypeScript · Guía rápida

> Lo esencial para crear, configurar, compilar y ejecutar un proyecto de TypeScript con Node.

## En 10 segundos

```bash
npm run build   # compila src/ → dist/
npm start       # ejecuta dist/index.js
```

## 1 · Crear el proyecto

```bash
mkdir mi-proyecto-ts
cd mi-proyecto-ts
npm init -y              # crea package.json
```

## 2 · Instalar TypeScript

```bash
npm i -D typescript      # dependencia de desarrollo (solo para compilar)
```

## 3 · Generar y ajustar `tsconfig.json`

```bash
npx tsc --init
```

Reglas clave dentro de `compilerOptions`:

| Opción | Valor | Para qué |
|---|---|---|
| `strict` | `true` | Activa todas las verificaciones estrictas |
| `rootDir` | `"./src"` | Dónde está el código fuente |
| `outDir` | `"./dist"` | Dónde se deja el JavaScript compilado |

> Sin `outDir`, `tsc` deja los `.js` junto a cada `.ts` dentro de `src/`. Desde TypeScript 6, si usas `outDir`, también hay que definir `rootDir`.

## 4 · Escribir el código

```bash
mkdir src
```

`src/index.ts`:

```ts
const saludo: string = "Hola TypeScript";
console.log(saludo);
```

## 5 · Compilar y ejecutar

| Acción | Comando directo | Script de `package.json` | Equivalente en .NET |
|---|---|---|---|
| Compilar | `npx tsc` | `npm run build` | `dotnet build` |
| Ejecutar | `node dist/index.js` | `npm start` | `dotnet run` |

Estructura final:

```text
mi-proyecto-ts/
├── package.json     ← scripts y dependencias (como el .csproj)
├── tsconfig.json    ← reglas del compilador
├── src/
│   └── index.ts     ← tu código
└── dist/
    └── index.js     ← lo que ejecuta Node (ignorado en .gitignore)
```

## Mapa mental: C# → TypeScript

Se amplía con cada tema que se replica. Tema 1: interfaces y clases (`csharwarroom_/Program.cs` → `src/index.ts`).

```mermaid
mindmap
  root((C# → TypeScript))
    Interfaces
      Estructurales: basta la forma
      Se borran al compilar
      Heredar de otra: sí, extends
      Herencia múltiple: sí
      Métodos por defecto: no
      Ocultar con new: no
    Clases
      Herencia simple: sí, extends
      Clase abstracta: sí
      Propiedad abstracta: sí, get y set
      sealed: no
      static class: no, módulo
      Todo método es virtual
      Ocultar con new: no
    Memoria
      Todo objeto en el heap
      Recolector de basura
      using con Symbol.dispose
    Tipos
      int y decimal: no, number
      NotImplementedException: throw Error
```

### Interfaces

| Concepto | C# | TypeScript |
|---|---|---|
| Declarar | `interface` | `interface` |
| Cómo se cumple | declarándola (nominal) | teniendo la forma (estructural) |
| Existe en ejecución | sí | no, se borra |
| Heredar de otra | `: Base` | `extends Base` |
| Heredar de varias | sí | sí |
| Métodos con cuerpo por defecto | sí (C# 8) | no |
| Ocultar un miembro con `new` | sí | no: el tipo debe ser compatible (TS2430) |
| Pública que hereda de una privada | error | se permite |
| Herencia cíclica | error | error (TS2310) |

### Clases

| Concepto | C# | TypeScript |
|---|---|---|
| Clase | `class` | `class` |
| Herencia de clases | simple | simple (`extends`) |
| Clase abstracta | `abstract class` | `abstract class` |
| Propiedad abstracta `{ get; set; }` | sí | sí: `abstract get` / `abstract set` |
| Inicializar una propiedad abstracta | error CS8050 | error TS1267 |
| Llamar a una clase sin `new` | error CS1955 | error TS2348 |
| Instanciar una clase abstracta | error | error TS2511 (solo al compilar) |
| `sealed` | sí | no |
| `static class` | sí | no: un módulo |
| `virtual` | opcional | todo método lo es |
| `override` | sí | sí (obligatorio con `noImplicitOverride`) |
| Constructores | varios, no se heredan | uno solo; si falta, se usa el de la base |
| `override ToString()` | sí | `toString()` |
| Igualdad | por referencia | por referencia |
| `NotImplementedException` | sí | `throw new Error(...)` |

### Memoria

| Concepto | C# | TypeScript |
|---|---|---|
| Dónde vive un objeto | clase en el heap, struct en el stack | todo en el heap |
| Quién libera | Garbage Collector | recolector del motor (V8) |
| Recursos externos | `IDisposable` / `using` | `using` + `Symbol.dispose` |
| `int` / `decimal` | sí | no: `number` (double de 64 bits) |
