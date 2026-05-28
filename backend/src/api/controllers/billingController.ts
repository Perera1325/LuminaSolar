import { Request, Response } from "express";
import { Invoice } from "../../entities/Invoice";
import { stripe } from "../../infrastructure/stripe";

export const getInvoices = async (req: Request, res: Response) => {
  try {
    const user = (req as any).dbUser;
    const query = user.role === "admin" ? {} : { userId: user._id };
    
    const invoices = await Invoice.find(query).populate("solarUnitId", "name");
    res.json(invoices);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createCheckoutSession = async (req: Request, res: Response) => {
  try {
    const user = (req as any).dbUser;
    const { invoiceId } = req.body;
    
    const invoice = await Invoice.findOne({ _id: invoiceId, userId: user._id });
    
    if (!invoice) {
      return res.status(404).json({ error: "Invoice not found" });
    }
    
    if (invoice.paymentStatus === "paid") {
      return res.status(400).json({ error: "Invoice already paid" });
    }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      ui_mode: "embedded",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `Solar Invoice - ${invoice.billingPeriodStart.toLocaleDateString()} to ${invoice.billingPeriodEnd.toLocaleDateString()}`,
            },
            unit_amount: invoice.amountDue,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      return_url: `${process.env.FRONTEND_URL}/billing/return?session_id={CHECKOUT_SESSION_ID}`,
      metadata: {
        invoiceId: invoice._id.toString(),
      }
    });

    res.json({ clientSecret: session.client_secret });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
