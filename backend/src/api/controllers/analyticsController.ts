import { Request, Response } from "express";
import { EnergyGenerationRecord } from "../../entities/EnergyGenerationRecord";
import { SolarUnit } from "../../entities/SolarUnit";
import { Invoice } from "../../entities/Invoice";

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const user = (req as any).dbUser;
    
    let unitsQuery = user.role === "admin" ? {} : { userId: user._id };
    const units = await SolarUnit.find(unitsQuery);
    const unitIds = units.map(u => u._id);

    // Aggregate total energy generated
    const totalEnergy = await EnergyGenerationRecord.aggregate([
      { $match: { solarUnitId: { $in: unitIds } } },
      { $group: { _id: null, total: { $sum: "$generatedKwH" } } }
    ]);

    // Aggregate unpaid invoices
    const pendingInvoices = await Invoice.aggregate([
      { $match: { userId: user._id, paymentStatus: "pending" } },
      { $group: { _id: null, total: { $sum: "$amountDue" } } }
    ]);

    // Send response
    res.json({
      unitsCount: units.length,
      totalEnergyGenerated: totalEnergy[0]?.total || 0,
      pendingAmountDue: pendingInvoices[0]?.total || 0,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
