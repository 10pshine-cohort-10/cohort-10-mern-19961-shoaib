import type { ErrorRequestHandler } from "express";
import logger from "../config/logger.js";

const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
    logger.error(
        {
            err,
            method: req.method,
            url: req.originalUrl,
        },
        "Request Error"
    );

    res.status(500).json({
        status: "error",
        message: "Internal server error",
    });
}

export default errorHandler;