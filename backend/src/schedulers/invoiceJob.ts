import { SolarUnit } from "../entities/SolarUnit";
import { Invoice } from "../entities/Invoice";
import { EnergyGenerationRecord } from "../entities/EnergyGenerationRecord";

export const generateInvoices = async () => {
  try {
    const units = await SolarUnit.find({ status: "active" });
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    for (const unit of units) {
      // Check if we need to generate an invoice
      const lastInvoice = await Invoice.findOne({ solarUnitId: unit._id }).sort({ billingPeriodEnd: -1 });

      const shouldGenerate = !lastInvoice || (now.getTime() - lastInvoice.billingPeriodEnd.getTime()) > (30 * 24 * 60 * 60 * 1000);

      if (shouldGenerate) {
        const periodStart = lastInvoice ? lastInvoice.billingPeriodEnd : thirtyDaysAgo;
        const periodEnd = now;

        // Calculate total energy in this period
        const records = await EnergyGenerationRecord.aggregate([
          {
            $match: {
              solarUnitId: unit._id,
              timestamp: { $gte: periodStart, $lte: periodEnd },
            }
          },
          {
            $group: { _id: null, total: { $sum: "$generatedKwH" } }
          }
        ]);

        const totalEnergy = records[0]?.total || 0;
        
        // Mock pricing logic: 10 cents per kWh
        const amountDue = Math.round(totalEnergy * 0.10 * 100); // in cents for Stripe

        if (amountDue > 0) {
          await Invoice.create({
            solarUnitId: unit._id,
            userId: unit.userId,
            billingPeriodStart: periodStart,
            billingPeriodEnd: periodEnd,
            totalEnergyGeneratedKwH: totalEnergy,
            amountDue,
            paymentStatus: "pending",
          });
          console.log(`Generated invoice for unit ${unit._id}`);
        }
      }
    }
  } catch (error) {
    console.error("Error generating invoices:", error);
  }
};
