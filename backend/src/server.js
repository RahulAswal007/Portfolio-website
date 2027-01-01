
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

import contactRouter from "./routes/contact.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

const allowedOrigin =
  process.env.FRONTEND_URL || "http://localhost:5173";

// Security middleware
app.use(helmet());

app.use(
  cors({
    origin: allowedOrigin,
    methods: ["GET", "POST"],
  })
);

// Request body parser
app.use(express.json({ limit: "10kb" }));

// Global API rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.use("/api", limiter);

// Root endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Rahul Aswal Portfolio API is running!",
  });
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "healthy",
    service: "Portfolio Backend",
    timestamp: new Date().toISOString(),
  });
});

// Contact form endpoint
app.use("/api/contact", contactRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found",
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

// Start server
app.listen(PORT, () => {
  console.log("-----------------------------------");
  console.log("  RAHUL ASWAL PORTFOLIO BACKEND");
  console.log("-----------------------------------");
  console.log(`Server running: http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log(`Contact API: http://localhost:${PORT}/api/contact`);
  console.log("-----------------------------------");
});
