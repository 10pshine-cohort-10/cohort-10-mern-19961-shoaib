import type { ErrorRequestHandler } from "express";
import logger from "../config/logger.js";
import AppError from "../utils/app-error.js";

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  logger.error(
    {
      errorName: err instanceof Error ? err.name : "UnknownError",
      method: req.method,
      url: req.path,
    },
    "Request Error",
  );

  if (res.headersSent) {
    return next(err);
  }

  // Handle application-specific errors
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    });
  }

  // Preserve safe client-error status codes from Express parsers
  if (typeof err.status === "number" && err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({
      status: "error",
      message: "Invalid request!",
    });
  }

  // Handle unexpected server errors
  return res.status(500).json({
    status: "error",
    message: "Internal server error!",
  });
};

export default errorHandler;
