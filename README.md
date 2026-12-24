1. Crea la carpeta e inicializa el proyecto:bash
mkdir mi-proyecto-ts
cd mi-proyecto-ts
npm init -y
Usa el código con precaución.
2. Instala TypeScript como dependencia de desarrollo:bash
npm i -D typescript
Usa el código con precaución.
3. Genera tsconfig.json:bash
npx tsc --init
Usa el código con precaución.
Ahí defines reglas como strict: true, rootDir / include (por ejemplo src) y outDir (por ejemplo dist).
4. Crea tu código fuente:bash
mkdir src
Usa el código con precaución.
Crea src/index.ts, por ejemplo:ts
const saludo: string = "Hola TypeScript";
console.log(saludo);
Usa el código con precaución.
5. Compila y ejecuta:bash
npx tsc
node dist/index.js