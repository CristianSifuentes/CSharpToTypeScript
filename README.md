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
