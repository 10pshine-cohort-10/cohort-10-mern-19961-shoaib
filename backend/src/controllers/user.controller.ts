import { type Request, type Response } from "express";
import logger from "../config/logger.js";
import AppError from "../utils/app-error.js";
import {
  loginUser,
  signupUser,
  getCurrentUser,
} from "../services/user.service.js";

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

type LoginPayload = {
  email: string;
  password: string;
};

const isLoginPayload = (body: unknown): body is LoginPayload => {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return false;
  }

  const payload = body as Record<string, unknown>;

  return (
    typeof payload.email === "string" && typeof payload.password === "string"
  );
};

export const login = async (
  req: Request<{}, unknown, unknown>,
  res: Response,
) => {
  if (!isLoginPayload(req.body)) {
    return res.status(400).json({
      status: "error",
      message: "Invalid request body!",
    });
  }

  const { email, password } = req.body;

  try {
    const allowedOrigin = process.env.FRONTEND_URL;
    const requestOrigin = req.get("origin");

    if (!allowedOrigin || requestOrigin !== allowedOrigin) {
      throw new AppError("Invalid request origin!", 403);
    }

    const token = await loginUser(email, password);

    return res
      .cookie("access_token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 15 * 60 * 1000,
        path: "/",
      })
      .status(200)
      .json({
        status: "success",
        message: "User logged in successfully!",
      });
  } catch (error) {
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({
        status: "error",
        message: error.message,
      });
    }

    logger.error({ err: error }, "Login Failed!");

    return res.status(500).json({
      status: "error",
      message: "Internal server error!",
    });
  }
};

export const logout = (_req: Request, res: Response) => {
  return res
    .clearCookie("access_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    })
    .status(200)
    .json({
      status: "success",
      message: "User logged out successfully!",
    });
};

export const getMe = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      throw new AppError("Authentication required!", 401);
    }

    const user = await getCurrentUser(userId);

    return res.status(200).json({
      status: "success",
      data: {
        user,
      },
    });
  } catch (error) {
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({
        status: "error",
        message: error.message,
      });
    }

    logger.error({ err: error }, "Failed to retrieve current user!");

    return res.status(500).json({
      status: "error",
      message: "Internal server error!",
    });
  }
};
