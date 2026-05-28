import axios from "axios";
import { SolarUnit, EnergyGenerationRecord } from "./models";

export const runSimulation = async () => {
  try {
    const units = await SolarUnit.find({ status: "active" });

    for (const unit of units) {
      // Fetch current weather from Open-Meteo for the unit's location
      const { latitude, longitude } = (unit as any).location;
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,cloud_cover,is_day&timezone=auto`;
      
      const response = await axios.get(weatherUrl);
      const current = response.data.current;
      
      const cloudCover = current.cloud_cover;
      const temperature = current.temperature_2m;
      const isDay = current.is_day; // 1 for day, 0 for night

      // Calculate generation
      let generation = 0;
      
      if (isDay === 1) {
        // Base generation based on capacity (assume max capacity per hour)
        let baseGeneration = (unit as any).capacityKw;
        
        // Efficiency drops with high temperature (above 25C, efficiency drops ~0.5% per degree)
        if (temperature > 25) {
          baseGeneration *= (1 - ((temperature - 25) * 0.005));
        }
        
        // Cloud cover impact (100% cloud cover = 80% drop in generation)
        baseGeneration *= (1 - (cloudCover * 0.008));
        
        // Simulate minor random fluctuations (+/- 5%)
        const fluctuation = 1 + (Math.random() * 0.1 - 0.05);
        
        generation = baseGeneration * fluctuation;
      }

      // Record to database
      await EnergyGenerationRecord.create({
        solarUnitId: unit._id,
        timestamp: new Date(),
        generatedKwH: Math.max(0, Number(generation.toFixed(2))),
        weatherConditions: {
          cloudCover,
          temperature,
          uvIndex: isDay === 1 ? Math.max(0, 10 - cloudCover / 10) : 0, // Mock UV index
        },
      });

      console.log(`Generated ${generation.toFixed(2)} kWh for unit ${(unit as any).name}`);
    }
  } catch (error) {
    console.error("Simulation error:", error);
  }
};
