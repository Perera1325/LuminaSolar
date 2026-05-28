import mongoose, { Document, Schema } from "mongoose";

export interface IInvoice extends Document {
  solarUnitId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  billingPeriodStart: Date;
  billingPeriodEnd: Date;
  totalEnergyGeneratedKwH: number;
  amountDue: number; // in cents for Stripe
  stripeInvoiceId?: string;
  paymentStatus: "pending" | "paid" | "failed";
  paidAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const InvoiceSchema = new Schema<IInvoice>(
  {
    solarUnitId: { type: Schema.Types.ObjectId, ref: "SolarUnit", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    billingPeriodStart: { type: Date, required: true },
    billingPeriodEnd: { type: Date, required: true },
    totalEnergyGeneratedKwH: { type: Number, required: true },
    amountDue: { type: Number, required: true },
    stripeInvoiceId: { type: String },
    paymentStatus: { type: String, enum: ["pending", "paid", "failed"], default: "pending" },
    paidAt: { type: Date },
  },
  { timestamps: true }
);

export const Invoice = mongoose.model<IInvoice>("Invoice", InvoiceSchema);
