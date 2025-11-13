// server.js
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";
import passport from "passport";
import session from "express-session";

// Import routes
import authRoutes from "./routes/auth.routes.js";

// Import Passport strategies
import "./config/passport.js";

dotenv.config();


const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
const ENV = process.env.NODE_ENV || "development";

const startServer = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGO_URI,);
    console.log("MongoDB connected successfully");

    const app = express();

    // Middlewares
    app.use(helmet());
    app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
    app.use(compression());
    app.use(express.json({ limit: "10mb" }));
    app.use(express.urlencoded({ extended: true }));

    // Passport session setup
    app.use(
      session({
        secret: process.env.SESSION_SECRET || "supersecret",
        resave: false,
        saveUninitialized: false,
      })
    );
    app.use(passport.initialize());
    app.use(passport.session());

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

    // API routes
    app.use("/api/auth", authRoutes);

    // Health check route
    app.get("/api/health", (req, res) => {
      res.status(200).json({ status: "OK", timestamp: new Date() });
    });

    // 404 handler
    app.use((req, res) => {
      res.status(404).json({ error: "Not Found" });
    });

    // Global error handler
    app.use((err, req, res, next) => {
      console.error(err.stack);
      res
        .status(err.status || 500)
        .json({ error: err.message || "Internal Server Error" });
    });

    // Start server
    app.listen(PORT, () => {
      console.log(`Server running in ${ENV} mode on port ${PORT}`);
    });

    // Graceful shutdown
    const shutdown = () => {
      console.log("Shutting down server...");
      mongoose.connection.close(false, () => {
        console.log("MongoDB connection closed.");
        process.exit(0);
      });
    };

    process.on("SIGTERM", shutdown);
    process.on("SIGINT", shutdown);
  } catch (err) {
    console.error("Server startup failed:", err);
    process.exit(1);
  }
};

startServer();
