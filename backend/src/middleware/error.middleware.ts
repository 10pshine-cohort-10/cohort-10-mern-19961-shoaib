import type { ErrorRequestHandler } from "express";
import logger from "../config/logger.js";

const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  let errorType: string | undefined;
  let errorStatus: number | undefined;
  const isErrorObject = typeof err === "object" && err !== null;

  if (isErrorObject && "type" in err && typeof err.type === "string") {
    errorType = err.type;
  }

  if (
    isErrorObject &&
    "status" in err &&
    typeof err.status === "number" &&
    Number.isInteger(err.status)
  ) {
    errorStatus = err.status;
  }

  logger.error(
    {
      type: errorType,
      status: errorStatus,
      method: req.method,
      url: req.originalUrl,
    },
    "Request Error",
  );

  if (res.headersSent) {
    return _next(err);
  }

  if (
    isErrorObject &&
    "status" in err &&
    typeof err.status === "number" &&
    Number.isInteger(err.status) &&
    err.status >= 400 &&
    err.status < 500
  ) {
    res.status(err.status).json({
      status: "error",
      message: "Invalid request!",
    });
  } else {
    res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
};

export default errorHandler;
