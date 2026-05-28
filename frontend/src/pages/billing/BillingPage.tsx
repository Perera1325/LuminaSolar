import React, { useState } from 'react';
import { useGetInvoicesQuery, useCreateCheckoutSessionMutation } from '../../services/api';
import { motion } from 'framer-motion';
import { FileText, CreditCard, CheckCircle, Clock } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || "pk_test_placeholder");

const BillingPage = () => {
  const { data: invoices, isLoading } = useGetInvoicesQuery();
  const [createSession, { isLoading: isCreatingSession }] = useCreateCheckoutSessionMutation();
  const [clientSecret, setClientSecret] = useState<string | null>(null);

  const handlePay = async (invoiceId: string) => {
    try {
      const { clientSecret } = await createSession({ invoiceId }).unwrap();
      setClientSecret(clientSecret);
    } catch (error) {
      console.error('Failed to create checkout session', error);
    }
  };

  if (clientSecret) {
    return (
      <div className="max-w-4xl mx-auto py-8">
        <button 
          onClick={() => setClientSecret(null)}
          className="mb-6 text-brand-600 hover:text-brand-700 font-medium flex items-center gap-2"
        >
          ← Back to Invoices
        </button>
        <div className="glass-card p-6 min-h-[600px]">
          <EmbeddedCheckoutProvider stripe={stripePromise} options={{ clientSecret }}>
            <EmbeddedCheckout />
          </EmbeddedCheckoutProvider>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Billing & Invoices</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">Manage your payments and billing history.</p>
      </div>

      <div className="grid gap-6">
        {invoices?.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">No invoices</h3>
            <p className="text-gray-500 mt-2">You don't have any invoices yet.</p>
          </div>
        ) : (
          invoices?.map((invoice: any, i: number) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={invoice._id}
              className="glass-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${invoice.paymentStatus === 'paid' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30' : 'bg-amber-100 text-amber-600 dark:bg-amber-900/30'}`}>
                  {invoice.paymentStatus === 'paid' ? <CheckCircle className="h-6 w-6" /> : <Clock className="h-6 w-6" />}
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                    {invoice.solarUnitId?.name || 'Solar Unit'} - {new Date(invoice.billingPeriodEnd).toLocaleDateString('default', { month: 'long', year: 'numeric' })}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(invoice.billingPeriodStart).toLocaleDateString()} to {new Date(invoice.billingPeriodEnd).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-500">
                    Energy: {invoice.totalEnergyGeneratedKwH} kWh
                  </p>
                </div>
              </div>
              
              <div className="flex flex-col sm:items-end gap-3 w-full sm:w-auto">
                <span className="text-2xl font-bold text-gray-900 dark:text-white">
                  ${(invoice.amountDue / 100).toFixed(2)}
                </span>
                {invoice.paymentStatus === 'pending' && (
                  <button
                    onClick={() => handlePay(invoice._id)}
                    disabled={isCreatingSession}
                    className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2"
                  >
                    <CreditCard className="h-4 w-4" />
                    {isCreatingSession ? 'Processing...' : 'Pay Now'}
                  </button>
                )}
                {invoice.paymentStatus === 'paid' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
                    Paid on {new Date(invoice.paidAt).toLocaleDateString()}
                  </span>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default BillingPage;
