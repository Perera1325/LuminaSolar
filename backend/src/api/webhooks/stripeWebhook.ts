import { Request, Response } from "express";
import { stripe } from "../../infrastructure/stripe";
import { Invoice } from "../../entities/Invoice";
import { Payment } from "../../entities/Payment";

export const handleStripeWebhook = async (req: Request, res: Response) => {
  const sig = req.headers["stripe-signature"] as string;

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body, // Must be raw body Buffer
      sig,
      process.env.STRIPE_WEBHOOK_SECRET as string
    );
  } catch (err: any) {
    console.error(`Webhook Error: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case "checkout.session.completed":
      const session = event.data.object as any;
      
      const invoiceId = session.metadata?.invoiceId;
      if (invoiceId) {
        // Mark invoice as paid
        await Invoice.findByIdAndUpdate(invoiceId, {
          paymentStatus: "paid",
          paidAt: new Date(),
        });

        // Record the payment
        await Payment.create({
          invoiceId,
          stripeSessionId: session.id,
          amount: session.amount_total,
          status: session.payment_status,
        });
        console.log(`Invoice ${invoiceId} marked as paid.`);
      }
      break;
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.send();
};
