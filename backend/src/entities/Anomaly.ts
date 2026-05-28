import mongoose, { Document, Schema } from "mongoose";

export interface IAnomaly extends Document {
  solarUnitId: mongoose.Types.ObjectId;
  type: string; // e.g., "power_drop", "nighttime_generation", "sensor_spike"
  severity: "critical" | "warning" | "info";
  description: string;
  timestamp: Date;
  status: "active" | "resolved";
  createdAt: Date;
  updatedAt: Date;
}

const AnomalySchema = new Schema<IAnomaly>(
  {
    solarUnitId: { type: Schema.Types.ObjectId, ref: "SolarUnit", required: true },
    type: { type: String, required: true },
    severity: { type: String, enum: ["critical", "warning", "info"], required: true },
    description: { type: String, required: true },
    timestamp: { type: Date, required: true },
    status: { type: String, enum: ["active", "resolved"], default: "active" },
  },
  { timestamps: true }
);

AnomalySchema.index({ solarUnitId: 1, status: 1 });

export const Anomaly = mongoose.model<IAnomaly>("Anomaly", AnomalySchema);
