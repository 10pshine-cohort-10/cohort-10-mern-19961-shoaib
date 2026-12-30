import jwt, { type SignOptions } from "jsonwebtoken";
import AppError from "./app-error.js";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN;

if (!JWT_SECRET) {
  throw new AppError("JWT_SECRET is missing from environment variables.", 500);
}

if (!JWT_EXPIRES_IN) {
  throw new AppError("JWT_EXPIRES_IN is missing", 500);
}

type TokenPayload = {
  id: number;
};

const isTokenPayload = (payload: unknown): payload is TokenPayload => {
  if (typeof payload !== "object" || payload === null) {
    return false;
  }

  const decoded = payload as Record<string, unknown>;

  return (
    typeof decoded.id === "number" &&
    Number.isInteger(decoded.id) &&
    decoded.id > 0
  );
};

const generateToken = (userID: number) => {
  if (!Number.isInteger(userID) || userID <= 0) {
    throw new AppError("Invalid user ID!", 500);
  }
  const payload: TokenPayload = {
    id: userID,
  };

  const tokenExpiry: SignOptions = {
    expiresIn: JWT_EXPIRES_IN as NonNullable<SignOptions["expiresIn"]>,
  };

  const token = jwt.sign(payload, JWT_SECRET, tokenExpiry);
  return token;
};

const verifyToken = (token: string): TokenPayload => {
  try {
    const decoded: unknown = jwt.verify(token, JWT_SECRET);
    if (!isTokenPayload(decoded)) {
      throw new AppError("Invalid token payload", 401);
    }
    return decoded;
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError("Invalid or expired token!", 401);
  }
};

export { generateToken, verifyToken };
