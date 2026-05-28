import mongoose, { Schema } from "mongoose";

const SolarUnitSchema = new Schema({
  name: String,
  location: {
    latitude: Number,
    longitude: Number,
    address: String,
  },
  capacityKw: Number,
  status: String,
});

export const SolarUnit = mongoose.model("SolarUnit", SolarUnitSchema);

const EnergyGenerationRecordSchema = new Schema({
  solarUnitId: { type: Schema.Types.ObjectId, ref: "SolarUnit" },
  timestamp: Date,
  generatedKwH: Number,
  weatherConditions: {
    cloudCover: Number,
    temperature: Number,
    uvIndex: Number,
  },
});

export const EnergyGenerationRecord = mongoose.model("EnergyGenerationRecord", EnergyGenerationRecordSchema);
