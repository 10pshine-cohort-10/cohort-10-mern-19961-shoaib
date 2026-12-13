import { type Request, type Response } from "express";
import logger from "../config/logger.js";
import AppError from "../utils/app-error.js";
import { signupUser } from "../services/user.service.js";

export const signup = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;
  try {
    await signupUser(name, email, password);

    return res.status(201).json({
      status: "scuccess",
      message: "User created successfully!",
    });
  } catch (error) {
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({
        status: "error",
        message: error.message,
      });
    }

    logger.error({ err: error }, "Signup failed!");

    return res.status(500).json({
      status: "error",
      message: "Internal server error!",
    });
  }
};
