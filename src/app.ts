import express from "express";

import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import { mainErrorMiddleware } from "./middlewares/errors/main-error.middleware.js";
import { authRoute } from "./routes/auth.route.js";
import { todoRoute } from "./routes/todo.route.js";

const app = express();

// auth
app.use("/auth", authRoute);

// todo list
app.use("/todos", todoRoute);

app.use(notFoundMiddleware);
app.use(mainErrorMiddleware);

app.listen(4000, (err: unknown) => {
  if (err) return console.log(err);
  console.log(`server is running on port ${4000}`);
});
