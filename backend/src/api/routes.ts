import { Router } from "express";
import { requireAuth } from "../middlewares/auth";
import { getDashboardStats } from "./controllers/analyticsController";
import { getSolarUnits, createSolarUnit } from "./controllers/solarUnitController";
import { getInvoices, createCheckoutSession } from "./controllers/billingController";

const router = Router();

// Secure all API routes
router.use(requireAuth);

// Dashboard / Analytics
router.get("/analytics/dashboard", getDashboardStats);

// Solar Units
router.get("/units", getSolarUnits);
router.post("/units", createSolarUnit);

// Billing
router.get("/invoices", getInvoices);
router.post("/checkout", createCheckoutSession);

export default router;
