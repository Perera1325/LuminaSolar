import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Use a placeholder base URL for development, normally loaded from env
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
    prepareHeaders: async (headers, { getState }) => {
      // In a real app with Clerk, you would get the token using useAuth() hook
      // and inject it here, but since RTK query runs outside components,
      // it's common to pass the token in the API call args or use a custom baseQuery
      const token = window.localStorage.getItem('clerk-db-jwt') || '';
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Dashboard', 'Units', 'Invoices', 'Anomalies'],
  endpoints: (builder) => ({
    getDashboardStats: builder.query<any, void>({
      query: () => '/analytics/dashboard',
      providesTags: ['Dashboard'],
    }),
    getUnits: builder.query<any, void>({
      query: () => '/units',
      providesTags: ['Units'],
    }),
    getInvoices: builder.query<any, void>({
      query: () => '/invoices',
      providesTags: ['Invoices'],
    }),
    createCheckoutSession: builder.mutation<any, { invoiceId: string }>({
      query: (body) => ({
        url: '/checkout',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const {
  useGetDashboardStatsQuery,
  useGetUnitsQuery,
  useGetInvoicesQuery,
  useCreateCheckoutSessionMutation,
} = api;
