## init node project

step 1 : pnpm init
step 2 : pnpm i -D typescript tsx @types/node

## init tsc

step 1 : pnpm tsc --init : create tsconfig.json
step 2 : update tsconfig.json

        "rootDir": "./src", // open
        "outDir": "./dist", // open

        //"sourceMap": true, // close
        //"declaration": true, // close
        //"declarationMap": true, // close

         "include": ["src/**/*"] // add

## setup express

step 1 : create src/app.ts
step 2 : pnpm i express
step 3 : pnpm i -D @types/express
step 4 : package.json add type : module
step 5 : package.json add scripts:  
 // "dev" :"tsx watch src/app.ts"
step 6 : setup express

```ts
// app.js
import express from "express";

const app = express();

app.listen(4000, (err: unknown) => {
  if (err) return console.log(err);
  console.log(`server is running on port ${4000}`);
});
```

# init prisma

step 1 : pnpm i -D prisma
step 2 : pnpm prisma init
step 3 : create model at prisma/schema.prisma
step 3 : setup env
step 3 : pnpm install @types/node @types/pg --save-dev
step 3 : pnpm install @prisma/client @prisma/adapter-pg pg dotenv
step 3 : pnpm prisma migrate dev --name init

# setup

step 1 : pnpm i zod
step 2 : pnpm i bcrypt
step 3 : pnpm i -D @types/bcrypt
step 4 : pnpm i jsonwebtoken
step 4 : pnpm i -D @types/jsonwebtoken
