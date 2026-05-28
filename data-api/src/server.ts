import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cron from "node-cron";
import { runSimulation } from "./simulator";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Connect to DB
mongoose.connect(process.env.MONGO_URI as string)
  .then(() => console.log("Data API Connected to MongoDB"))
  .catch((err) => console.error("MongoDB Connection Error:", err));

// Start Simulation Cron (e.g., every 15 minutes)
cron.schedule("*/15 * * * *", () => {
  console.log("Running energy generation simulation...");
  runSimulation();
});

// Health check route
app.get("/health", (req, res) => {
  res.json({ status: "Data API Simulation Service Running" });
});

app.listen(PORT, () => {
  console.log(`Data API Simulator running on port ${PORT}`);
});
