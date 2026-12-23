import pool from "../config/database.js";
import logger from "../config/logger.js";
import AppError from "../utils/app-error.js";

const checkForDuplications = async (email: string) => {
  try {
    const duplicate = await pool.query(
      `SELECT email FROM users
      WHERE email = $1`,
      [email],
    );

    if (duplicate.rows.length === 0) {
      return false;
    } else {
      return true;
    }
  } catch (error) {
    logger.error({ err: error }, "Failed to check for duplications!");
    throw error;
  }
};

const addUser = async (name: string, email: string, hashPass: string) => {
  try {
    await pool.query(
      `INSERT INTO users
       (user_name, email, password_hash)
       VALUES
       ($1, $2, $3)`,
      [name, email, hashPass],
    );
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "23505"
    ) {
      throw new AppError("Email already exists!", 409);
    }
    logger.error({ err: error }, "Failed to add user in the database!");
    throw error;
  }
};

const findUserByEmail = async (email: string) => {
  try {
    const user = await pool.query(
      `SELECT user_id, user_name, email, password_hash
      FROM users
      WHERE email = $1`,
      [email],
    );

    if (user.rows.length === 0) {
      return null;
    }

    return user.rows[0];
  } catch (error) {
    logger.error({ err: error }, "Failed to find user in the database!");
    throw error;
  }
};

const findUserById = async (userId: number) => {
  try {
    const user = await pool.query(
      `SELECT user_id, user_name, email
       FROM users
       WHERE user_id = $1`,
      [userId],
    );

    if (user.rows.length === 0) {
      return null;
    }

    return user.rows[0];
  } catch (error) {
    logger.error({ err: error }, "Failed to find user by ID!");
    throw error;
  }
};

export { checkForDuplications, addUser, findUserByEmail, findUserById };
