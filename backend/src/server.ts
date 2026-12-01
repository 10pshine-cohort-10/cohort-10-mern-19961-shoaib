import "dotenv/config";
import app from "./app.js";
import pool from "./config/database.js";
import logger from "./config/logger.js";

const PORT = Number(process.env.PORT) || 3000;

const startServer = async () => {
  try {
    await pool.query("SELECT 1");
    logger.info("Database connected successfully!");

    const server = app.listen(PORT, async (error) => {
      if (error) {
        logger.error({ err: error }, "Error starting the server!");
        process.exitCode = 1;
        try {
          await pool.end();
        } catch (error) {
          logger.error(
            { err: error },
            "Error terminating the PostgreSQL pool connection!",
          );
        }
      } else {
        logger.info({ port: PORT }, "Server is running!");
      }
    });

    let isShuttingDown = false;
    let shutdownTimer: NodeJS.Timeout | undefined;

    const shutdown = () => {
      if (isShuttingDown) {
        logger.warn(
          "Second shutdown signal received. Forcing connection closure.",
        );

        if (shutdownTimer) {
          clearTimeout(shutdownTimer);
        }

        server.closeAllConnections();
        return;
      }

      isShuttingDown = true;

      logger.info("Shutting down server...");

      server.close(async (error) => {
        if (shutdownTimer) {
          clearTimeout(shutdownTimer);
        }
        if (error) {
          logger.error({ err: error }, "Error closing HTTP server");
          process.exitCode = 1;
        } else {
          logger.info("HTTP server closed");
        }

        try {
          await pool.end();
          logger.info("Database connection pool closed");
        } catch (error) {
          logger.error(
            { err: error },
            "Error closing database connection pool",
          );
          process.exitCode = 1;
        }
      });

      shutdownTimer = setTimeout(() => {
        server.closeAllConnections();
      }, 10000);
      shutdownTimer.unref();
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (error) {
    logger.error({ err: error }, "Database connection error");
    process.exit(1);
  }
};

startServer();
