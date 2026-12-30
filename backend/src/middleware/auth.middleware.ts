import type { Request, Response, NextFunction } from "express";
import AppError from "../utils/app-error.js";
import { verifyToken } from "../utils/jwt.js";

const authMiddleware = (req: Request, _res: Response, next: NextFunction) => {
  try {
    const token = req.cookies?.access_token;

    if (!token) {
      throw new AppError("Authentication required!", 401);
    }

    const decoded = verifyToken(token);

    req.user = {
      id: decoded.id,
    };

    next();
  } catch (error) {
    next(error);
  }
};

export default authMiddleware;
