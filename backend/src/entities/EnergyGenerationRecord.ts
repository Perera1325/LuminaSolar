import mongoose, { Document, Schema } from "mongoose";

export interface IEnergyGenerationRecord extends Document {
  solarUnitId: mongoose.Types.ObjectId;
  timestamp: Date;
  generatedKwH: number;
  weatherConditions: {
    cloudCover: number;
    temperature: number;
    uvIndex: number;
  };
}

const EnergyGenerationRecordSchema = new Schema<IEnergyGenerationRecord>(
  {
    solarUnitId: { type: Schema.Types.ObjectId, ref: "SolarUnit", required: true },
    timestamp: { type: Date, required: true },
    generatedKwH: { type: Number, required: true },
    weatherConditions: {
      cloudCover: { type: Number, required: true },
      temperature: { type: Number, required: true },
      uvIndex: { type: Number, required: true },
    },
  },
  { timestamps: true }
);

// Index for efficient timeseries queries
EnergyGenerationRecordSchema.index({ solarUnitId: 1, timestamp: -1 });

export const EnergyGenerationRecord = mongoose.model<IEnergyGenerationRecord>("EnergyGenerationRecord", EnergyGenerationRecordSchema);
