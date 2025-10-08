import express, { Application } from "express";
import router from "./app/router";
import { globalErrorHandler } from "./app/middleware/globalErrorHandler";

const app: Application = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use('/api/v1', router);
app.use(globalErrorHandler)

export default app;
