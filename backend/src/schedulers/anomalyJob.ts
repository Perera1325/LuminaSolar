import { SolarUnit } from "../entities/SolarUnit";
import { EnergyGenerationRecord } from "../entities/EnergyGenerationRecord";
import { Anomaly } from "../entities/Anomaly";

export const detectAnomalies = async () => {
  try {
    const units = await SolarUnit.find({ status: "active" });
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);

    for (const unit of units) {
      // Get recent generation records
      const records = await EnergyGenerationRecord.find({
        solarUnitId: unit._id,
        timestamp: { $gte: oneHourAgo }
      }).sort({ timestamp: -1 });

      if (records.length === 0) continue;

      const latestRecord = records[0];
      const hour = latestRecord.timestamp.getHours();
      
      // Anomaly 1: Nighttime generation (assuming night is 8 PM to 5 AM)
      if ((hour >= 20 || hour <= 5) && latestRecord.generatedKwH > 0.1) {
        await createAnomaly(unit._id, "nighttime_generation", "warning", `Unexpected generation of ${latestRecord.generatedKwH} kWh at night.`);
      }

      // Anomaly 2: Zero generation during peak sunlight (assuming 10 AM to 2 PM, low cloud cover)
      if (hour >= 10 && hour <= 14 && latestRecord.weatherConditions.cloudCover < 30 && latestRecord.generatedKwH === 0) {
        await createAnomaly(unit._id, "zero_generation_sunlight", "critical", "Zero power generation during peak sunlight hours.");
      }

      // Anomaly 3: Sudden power drop (compare with previous record)
      if (records.length >= 2) {
        const prevRecord = records[1];
        if (prevRecord.generatedKwH > 2 && latestRecord.generatedKwH < 0.2 && latestRecord.weatherConditions.cloudCover < 50) {
          await createAnomaly(unit._id, "sudden_power_drop", "critical", "Sudden 90%+ drop in power generation under clear weather.");
        }
      }
    }
  } catch (error) {
    console.error("Error detecting anomalies:", error);
  }
};

const createAnomaly = async (solarUnitId: any, type: string, severity: "critical" | "warning" | "info", description: string) => {
  // Prevent duplicate active anomalies of the same type for the same unit
  const existing = await Anomaly.findOne({ solarUnitId, type, status: "active" });
  if (!existing) {
    await Anomaly.create({
      solarUnitId,
      type,
      severity,
      description,
      timestamp: new Date(),
    });
    console.log(`Anomaly created: ${type} for unit ${solarUnitId}`);
  }
};
