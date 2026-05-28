import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { connectDB } from "./config/db";
import { handleStripeWebhook } from "./api/webhooks/stripeWebhook";
import apiRoutes from "./api/routes";
import { startCronJobs } from "./schedulers";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to DB
connectDB();

// Middlewares
app.use(helmet());
app.use(cors());

// Stripe Webhook MUST use raw body
app.post("/api/webhooks/stripe", express.raw({ type: "application/json" }), handleStripeWebhook);

// Body Parser for other routes
app.use(express.json());

// Routes
app.use("/api", apiRoutes);

// Error Handling
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal Server Error" });
});

// Start schedulers
startCronJobs();

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
