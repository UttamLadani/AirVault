
import express from "express";
import cors from "cors";
import { apiLimiter } from "./middleware/rateLimiter.js";
import authRoutes from "./routes/authRoutes.js";
import healthRoutes from "./routes/healthRoutes.js";

const app = express();

// Disable Express information header
app.disable("x-powered-by");

// CORS Configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// Global API Rate Limiter
app.use(apiLimiter);

// Body Parsing Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root Route
app.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Welcome to AirVault Backend API",
  });
});

// Authentication Routes
app.use("/api/auth", authRoutes);

// Health Check Routes
app.use("/api/health", healthRoutes);

export default app;
