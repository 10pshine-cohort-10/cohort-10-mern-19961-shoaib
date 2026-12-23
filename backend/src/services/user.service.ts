import bcrypt from "bcrypt";
import AppError from "../utils/app-error.js";
import {
  checkForDuplications,
  addUser,
  findUserByEmail,
  findUserById,
} from "../repositories/user.repository.js";
import { generateToken } from "../utils/jwt.js";

const generateHashPassword = async (pass: string) => {
  const salt = 10;
  const hashpass = await bcrypt.hash(pass, salt);
  return hashpass;
};

const validateUserInputs = (
  name: string,
  email: string,
  password: string,
): boolean => {
  if (!name.trim() || !email.trim() || !password) {
    return true;
  }

  return false;
};

const validateLoginInputs = (email: string, password: string) => {
  if (!email.trim() || !password) {
    return true;
  }

  return false;
};

const validateEmailFormat = (email: string): boolean => {
  if (email.length > 254) {
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailRegex.test(email);
};

export const signupUser = async (
  name: string,
  email: string,
  password: string,
) => {
  const isEmpty = validateUserInputs(name, email, password);
  if (isEmpty) {
    throw new AppError("All fields are required!", 400);
  }

  const normalizedEmail = email.trim().toLowerCase();

  const isValidEmail = validateEmailFormat(normalizedEmail);

  if (!isValidEmail) {
    throw new AppError("Please provide a valid email address.", 400);
  }

  if (password.length < 8) {
    throw new AppError("Password must be at least 8 character long.", 400);
  }

  if (Buffer.byteLength(password, "utf8") > 72) {
    throw new AppError("Password cannot exceed 72 bytes.", 400);
  }

  const isAlreadyExists = await checkForDuplications(normalizedEmail);

  if (isAlreadyExists) {
    throw new AppError("Email already exists", 409);
  }

  const hashPass = await generateHashPassword(password);

  await addUser(name.trim(), normalizedEmail, hashPass);
};

export const loginUser = async (email: string, password: string) => {
  const isEmpty = validateLoginInputs(email, password);
  if (isEmpty) {
    throw new AppError("All fields are required!", 400);
  }

  const normalizedEmail = email.trim().toLowerCase();

  const isValidEmail = validateEmailFormat(normalizedEmail);

  if (!isValidEmail) {
    throw new AppError("Please provide a valid email address.", 400);
  }

  const foundUser = await findUserByEmail(normalizedEmail);
  if (!foundUser) {
    throw new AppError("Invalid email or password!", 401);
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    foundUser.password_hash,
  );
  if (!isPasswordValid) {
    throw new AppError("Invalid email or password!", 401);
  }

  const token = generateToken(foundUser.user_id);
  return token;
};

export const getCurrentUser = async (userId: number) => {
  const user = await findUserById(userId);

  if (!user) {
    throw new AppError("User not found!", 404);
  }

  return user;
};
