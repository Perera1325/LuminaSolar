import { Request, Response } from "express";
import { SolarUnit } from "../../entities/SolarUnit";

export const getSolarUnits = async (req: Request, res: Response) => {
  try {
    const user = (req as any).dbUser;
    const query = user.role === "admin" ? {} : { userId: user._id };
    
    const units = await SolarUnit.find(query);
    res.json(units);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createSolarUnit = async (req: Request, res: Response) => {
  try {
    const user = (req as any).dbUser;
    const { name, location, capacityKw, installationDate } = req.body;
    
    const newUnit = await SolarUnit.create({
      userId: user._id,
      name,
      location,
      capacityKw,
      installationDate
    });

    res.status(201).json(newUnit);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
