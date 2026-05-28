import { Request, Response, NextFunction } from "express";
import { ClerkExpressRequireAuth, RequireAuthProp, StrictAuthProp } from "@clerk/clerk-sdk-node";
import { User } from "../entities/User";

declare global {
  namespace Express {
    interface Request extends StrictAuthProp {}
  }
}

// Ensure the user is authenticated via Clerk
export const requireAuth = ClerkExpressRequireAuth({
  // options if needed
});

// Sync Clerk user with our MongoDB User model
export const syncUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth;
    if (!auth || !auth.userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const clerkId = auth.userId;
    let user = await User.findOne({ clerkId });

    if (!user) {
      // Create user with some default data if they don't exist yet in our DB.
      // In a real app, a Clerk webhook would handle this registration optimally.
      user = await User.create({
        clerkId,
        email: `user_${clerkId}@placeholder.com`, // We would normally get this from Clerk API or webhook
        firstName: "New",
        lastName: "User",
        role: "user",
      });
    }

    // Attach user to request for further use in controllers
    (req as any).dbUser = user;
    next();
  } catch (error) {
    next(error);
  }
};

export const requireAdmin = async (req: Request, res: Response, next: NextFunction) => {
  const user = (req as any).dbUser;
  if (!user || user.role !== "admin") {
    return res.status(403).json({ error: "Forbidden: Admins only" });
  }
  next();
};
