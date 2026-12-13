import express, { urlencoded } from "express";
import { pinoHttp } from "pino-http";
import logger from "./config/logger.js";
import errorHandler from "./middleware/error.middleware.js";
import router from "./routes/user.routes.js";

const app = express();

app.use(pinoHttp({ logger, autoLogging: true }));

app.use(express.json());
app.use(urlencoded({ extended: true }));

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Notes API is running",
  });
});

app.use("/api/users", router);

app.use((_req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route not found!",
  });
});

app.use(errorHandler);

export default app;
