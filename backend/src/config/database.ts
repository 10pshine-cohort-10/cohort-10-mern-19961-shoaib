import { Pool } from "pg";
import logger from "./logger.js";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on("error", (error) => {
  logger.error({ err: error }, "PostgreSQL pool error!");
});

export default pool;
