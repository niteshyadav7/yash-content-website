// server.js
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";
import cluster from "cluster";
import os from "os";
import fs from "fs";

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
const ENV = process.env.NODE_ENV || "development";
const NUM_CPUS = os.cpus().length;

// Function to start the server
const startServer = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected successfully");

    const app = express();

    // Middlewares
    app.use(helmet());
    app.use(cors());
    app.use(compression());
    app.use(express.json({ limit: "10mb" }));
    app.use(express.urlencoded({ extended: true }));

    // Logging
    if (ENV === "development") {
      app.use(morgan("dev"));
    } else {
      app.use(morgan("combined"));
    }

    // Rate limiting
    const limiter = rateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 100, // max requests per IP
      message: "Too many requests, try again later.",
    });
    app.use(limiter);

    // Basic health check route
    app.get("/api/health", (req, res) => {
      res.status(200).json({ status: "OK", timestamp: new Date() });
    });

    // Example MongoDB route
    app.get("/api/users", async (req, res, next) => {
      try {
        const users = await mongoose.connection.db.collection("users").find().toArray();
        res.json(users);
      } catch (err) {
        next(err);
      }
    });

    // 404 handler
    app.use((req, res) => {
      res.status(404).json({ error: "Not Found" });
    });

    // Global error handler
    app.use((err, req, res, next) => {
      console.error(err.stack);
      res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
    });

    // HTTPS options (only in production if you have SSL)
    let server;
    if (ENV === "production" && process.env.SSL_KEY && process.env.SSL_CERT) {
      server = fs.readFileSync(process.env.SSL_KEY) && fs.readFileSync(process.env.SSL_CERT)
        ? require("https").createServer(
            {
              key: fs.readFileSync(process.env.SSL_KEY),
              cert: fs.readFileSync(process.env.SSL_CERT),
            },
            app
          )
        : app;
    } else {
      server = app;
    }

    // Start server
    server.listen(PORT, () => {
      console.log(`Server running in ${ENV} mode on port ${PORT}`);
    });

    // Graceful shutdown
    const shutdown = () => {
      console.log("Shutting down server...");
      server.close(() => {
        mongoose.connection.close(false, () => {
          console.log("MongoDB connection closed.");
          process.exit(0);
        });
      });
    };

    process.on("SIGTERM", shutdown);
    process.on("SIGINT", shutdown);
  } catch (err) {
    console.error("Server startup failed:", err);
    process.exit(1);
  }
};

// Clustering for production
if (ENV === "production" && cluster.isMaster) {
  console.log(`Master process ${process.pid} is running`);
  for (let i = 0; i < NUM_CPUS; i++) {
    cluster.fork();
  }
  cluster.on("exit", (worker) => {
    console.log(`Worker ${worker.process.pid} died, starting new worker`);
    cluster.fork();
  });
} else {
  startServer();
}
