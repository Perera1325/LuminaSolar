import mongoose, { Document, Schema } from "mongoose";

export interface ISolarUnit extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  capacityKw: number;
  installationDate: Date;
  status: "active" | "maintenance" | "offline";
  createdAt: Date;
  updatedAt: Date;
}

const SolarUnitSchema = new Schema<ISolarUnit>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    location: {
      latitude: { type: Number, required: true },
      longitude: { type: Number, required: true },
      address: { type: String, required: true },
    },
    capacityKw: { type: Number, required: true },
    installationDate: { type: Date, required: true },
    status: { type: String, enum: ["active", "maintenance", "offline"], default: "active" },
  },
  { timestamps: true }
);

export const SolarUnit = mongoose.model<ISolarUnit>("SolarUnit", SolarUnitSchema);
