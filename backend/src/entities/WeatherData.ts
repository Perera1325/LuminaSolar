import mongoose, { Document, Schema } from "mongoose";

export interface IWeatherData extends Document {
  location: string;
  timestamp: Date;
  cloudCover: number;
  temperature: number;
  uvIndex: number;
  windSpeed: number;
  solarRadiation: number;
}

const WeatherDataSchema = new Schema<IWeatherData>(
  {
    location: { type: String, required: true },
    timestamp: { type: Date, required: true },
    cloudCover: { type: Number, required: true },
    temperature: { type: Number, required: true },
    uvIndex: { type: Number, required: true },
    windSpeed: { type: Number, required: true },
    solarRadiation: { type: Number, required: true },
  },
  { timestamps: true }
);

WeatherDataSchema.index({ location: 1, timestamp: -1 });

export const WeatherData = mongoose.model<IWeatherData>("WeatherData", WeatherDataSchema);
