import type { ErrorRequestHandler } from "express";
import logger from "../config/logger.js";
import AppError from "../utils/app-error.js";

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  logger.error(
    {
      errorName: err instanceof Error ? err.name : "UnknownError",
      errorMessage: err instanceof Error ? err.message : "Unknown error",
      method: req.method,
      url: req.path,
    },
    "Request Error",
  );

  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    });
  }

  return res.status(500).json({
    status: "error",
    message: "Internal server error!",
  });
};

export default errorHandler;
