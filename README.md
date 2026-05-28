# LuminaSolar: Next-Gen Solar Energy Analytics & Billing Platform

LuminaSolar is an enterprise-grade full-stack MERN application designed to manage solar energy assets. It features a premium UI/UX inspired by modern SaaS platforms (like Stripe, Vercel, and Tesla), an AI-driven anomaly detection engine, real-time simulated solar analytics, and a fully integrated Stripe billing system.

## 🌟 Key Features

- **Advanced Dashboard**: Real-time energy generation analytics powered by `recharts`.
- **Weather Integration**: Uses Open-Meteo API to adjust simulated solar generation based on real-time cloud cover and temperature.
- **AI Anomaly Detection Engine**: Background Node-Cron jobs analyze timeseries data to detect sudden power drops, nighttime generation, and sensor anomalies.
- **Stripe Billing System**: Fully automated invoice generation via background jobs, integrated with Stripe Embedded Checkout and secure Webhooks.
- **Premium UI/UX**: Built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React. Features glassmorphism, fluid animations, and a sleek dark mode.
- **Secure Authentication**: Integrated with Clerk for authentication and Role-Based Access Control (RBAC).

## 🏗️ Architecture

The platform consists of three main microservices:

1. **Frontend**: React application utilizing RTK Query for state management and API calls.
2. **Backend**: Express.js server utilizing a clean architecture pattern to serve API endpoints, handle Stripe Webhooks, and manage database entities via Mongoose.
3. **Data API**: A standalone simulation service that runs cron jobs to fetch weather data and generate realistic solar output metrics into MongoDB.

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas cluster (or local instance)
- Stripe Account (Test Mode)
- Clerk Account

### 1. Database & Environment Setup

Create `.env` files in each respective folder:

**Backend (`backend/.env`)**:
```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/luminasolar
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
FRONTEND_URL=http://localhost:5173
```

**Data API (`data-api/.env`)**:
```env
PORT=5001
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/luminasolar
```

**Frontend (`frontend/.env`)**:
```env
VITE_API_URL=http://localhost:5000/api
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
VITE_STRIPE_PUBLIC_KEY=pk_test_...
```

### 2. Installation & Running Locally

Install dependencies for all three services and start them concurrently:

**Terminal 1 (Backend)**
```bash
cd backend
npm install
npm run dev
```

**Terminal 2 (Data API)**
```bash
cd data-api
npm install
npm run dev
```

**Terminal 3 (Frontend)**
```bash
cd frontend
npm install
npm run dev
```

### 3. Testing Stripe Webhooks Locally
Use the Stripe CLI to forward events to your local backend:
```bash
stripe listen --forward-to localhost:5000/api/webhooks/stripe
```

## 🌍 Deployment Configuration

- **Frontend (Netlify)**: Connect your repository, set the build command to `npm run build`, and publish directory to `dist`.
- **Backend (Render)**: Set up a Web Service, specify root directory as `backend`, build command `npm install && npx tsc`, start command `npm start`. Set env variables.
- **Data API (Render)**: Set up a Background Worker or Web Service (since it has a health check route) similarly, but point to `data-api`.

---
*Built with ❤️ as part of the Stemlink Final Project.*
