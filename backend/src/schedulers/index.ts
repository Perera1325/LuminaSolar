import cron from "node-cron";
import { generateInvoices } from "./invoiceJob";
import { detectAnomalies } from "./anomalyJob";

export const startCronJobs = () => {
  // Run invoice generation every day at midnight
  cron.schedule("0 0 * * *", () => {
    console.log("Running invoice generation job...");
    generateInvoices();
  });

  // Run anomaly detection every hour
  cron.schedule("0 * * * *", () => {
    console.log("Running anomaly detection job...");
    detectAnomalies();
  });

  console.log("Cron jobs started.");
};
