import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import winston from "winston";
import volunteerRoutes from "./routes/volunteerRoutes.js";
import donorRoutes from "./routes/donorRoutes.js";
import ngoRoutes from "./routes/ngoRoutes.js";
import companyRoutes from "./routes/companyRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import athleteRoutes from "./routes/athleteRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// ---- Winston Logger Setup ----
const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.colorize(),
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    winston.format.printf(({ timestamp, level, message }) => {
      return `[${timestamp}] ${level}: ${message}`;
    })
  ),
  transports: [new winston.transports.Console()],
});

// ---- Middleware ----
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:3000", "http://localhost:8080"],
    credentials: true,
  })
);

app.use(cookieParser());
app.use(morgan("dev"));

// ---- MongoDB Connection ----
mongoose
  .connect(process.env.MONGO_URI)
  .then(() =>
    logger.info(
      `✅ MongoDB connected successfully at ${mongoose.connection.host}:${mongoose.connection.port}/${mongoose.connection.name}`
    )
  )
  .catch((error) =>
    logger.error(`❌ MongoDB connection error: ${error.message}`)
  );

// ---- Routes ----
app.use("/api/volunteers", volunteerRoutes);
app.use("/api/donors", donorRoutes);
app.use("/api/ngos", ngoRoutes);
app.use("/api/companies", companyRoutes);
app.use("/api/athletes", athleteRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/payments", paymentRoutes);
// ---- Health Check ----
app.get("/health", (req, res) => {
  logger.info("Health check requested");
  res.status(200).json({
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// ---- 404 Handler ----
app.use((req, res) => {
  logger.warn(`⚠️ Route not found: ${req.method} ${req.originalUrl}`);
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// ---- Error Handler ----
app.use((err, req, res, next) => {
  logger.error(`❌ ${err.message}`);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

// ---- Start Server ----
app.listen(PORT, () => {
  logger.info(`🚀 Server running on port ${PORT}`);
  logger.info(`🌍 Environment: ${process.env.NODE_ENV || "development"}`);
});