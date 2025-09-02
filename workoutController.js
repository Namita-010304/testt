import Workout from "../models/Workout.js";

// ✅ Get all workouts for logged-in user

export const getWorkouts = async (req, res) => {
  console.log("User in getWorkouts:", req.user);  // Debug
  try {
    const workouts = await Workout.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
    res.json(workouts);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Get single workout by id if owned by user
export const getWorkout = async (req, res) => {
  try {
    const workout = await Workout.findOne({ _id: req.params.id, createdBy: req.user._id });
    if (!workout) return res.status(404).json({ message: "Workout not found" });
    res.json(workout);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Create a new workout with logged-in user as creator
export const createWorkout = async (req, res) => {
  const { title, reps, load } = req.body;
  try {
    const workout = await Workout.create({
      title,
      reps,
      load,
      createdBy: req.user._id,
    });
    res.status(201).json(workout);
  } catch (err) {
    res.status(400).json({ message: "Error creating workout", error: err.message });
  }
};

// ✅ Update a workout if owned by user
export const updateWorkout = async (req, res) => {
  try {
    // Ensure workout belongs to user before update
    const workout = await Workout.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user._id },
      req.body,
      { new: true }
    );
    if (!workout) return res.status(404).json({ message: "Workout not found" });
    res.json(workout);
  } catch (err) {
    res.status(400).json({ message: "Error updating workout", error: err.message });
  }
};

// ✅ Delete a workout if owned by user
export const deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findOneAndDelete({ _id: req.params.id, createdBy: req.user._id });
    if (!workout) return res.status(404).json({ message: "Workout not found" });
    res.json({ message: "Workout deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting workout", error: err.message });
  }
};
