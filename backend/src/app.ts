import express, { urlencoded } from "express";
import cors from "cors";
import { pinoHttp } from "pino-http";
import logger from "./config/logger.js";
import errorHandler from "./middleware/error.middleware.js";
import router from "./routes/user.routes.js";
import cookieParser from "cookie-parser";
import noteRouter from "./routes/note.routes.js";

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(pinoHttp({ logger, autoLogging: true }));

app.use(express.json());
app.use(urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Notes API is running",
  });
});

app.use("/api/users", router);
app.use("/api/notes", noteRouter);

app.use((_req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route not found!",
  });
});

app.use(errorHandler);

export default app;
