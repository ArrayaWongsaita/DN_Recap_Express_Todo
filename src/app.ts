import express from "express";

import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import { mainErrorMiddleware } from "./middlewares/errors/main-error.middleware.js";
import { authRoute } from "./routes/auth.route.js";
import { todoRoute } from "./routes/todo.route.js";
import { zodErrorMiddleware } from "./middlewares/errors/zod-error.middleware.js";
import { prismaErrorMiddleware } from "./middlewares/errors/prisma-error.middleware.js";
import { jwtErrorMiddleware } from "./middlewares/errors/jwt-error.middleware.js";

const app = express();

// setup
app.use(express.json());

// auth
app.use("/auth", authRoute);

// todo list
app.use("/todos", todoRoute);

app.use(notFoundMiddleware);

// error handling
app.use(jwtErrorMiddleware);
app.use(prismaErrorMiddleware);
app.use(zodErrorMiddleware);
app.use(mainErrorMiddleware);

app.listen(4000, (err: unknown) => {
  if (err) return console.log(err);
  console.log(`server is running on port ${4000}`);
});
