import express from "express";
import {
  getWorkouts,
  getWorkout,
  createWorkout,
  updateWorkout,
  deleteWorkout,
} from "../controllers/workoutController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all workout routes
router.get("/", protect, getWorkouts);
router.get("/:id", protect, getWorkout);
router.post("/", protect, createWorkout);
router.put("/:id", protect, updateWorkout);
router.delete("/:id", protect, deleteWorkout);

export default router;
