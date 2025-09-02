// backend/server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import workoutRoutes from "./routes/workoutRoutes.js";

dotenv.config();

// DB connection
connectDB();

const app = express();

// Middlewares
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true,
  })
);

app.use(express.json()); // parse JSON requests

// Auth routes
app.use("/api/auth", authRoutes);

// Workout routes
app.use("/api/workouts", workoutRoutes);

//test routes
app.get("/api/test", (req, res) => {
  res.json({ message: "Test route works!" });
});

// Routes
app.get("/", (req, res) => {
  res.send("Api is running !");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});


