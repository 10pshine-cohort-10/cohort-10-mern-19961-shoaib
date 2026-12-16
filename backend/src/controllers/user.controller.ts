import { type Request, type Response } from "express";
import logger from "../config/logger.js";
import AppError from "../utils/app-error.js";
import { signupUser } from "../services/user.service.js";

type SignupPayload = {
  name: string;
  email: string;
  password: string;
};

const isSignupPayload = (body: unknown): body is SignupPayload => {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return false;
  }

  const payload = body as Record<string, unknown>;

  return (
    typeof payload.name === "string" &&
    typeof payload.email === "string" &&
    typeof payload.password === "string"
  );
};

export const signup = async (req: Request<{}, any, unknown>, res: Response) => {
  if (!isSignupPayload(req.body)) {
    return res.status(400).json({
      status: "error",
      message: "Invalid request body!",
    });
  }

  const { name, email, password } = req.body;
  try {
    await signupUser(name, email, password);

    return res.status(201).json({
      status: "success",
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
