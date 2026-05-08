# Real-Time ISS + News + AI Dashboard

A modern dashboard web app featuring real-time International Space Station tracking, a news dashboard, and an AI chatbot constrained strictly to dashboard data.

## Features

- **Real-Time ISS Tracking**: Live map and coordinates updated every 15 seconds.
- **ISS Speed Trend**: Interactive chart showing the ISS speed over the last 30 measurements.
- **News Dashboard**: Latest breaking news with search, sort, and caching.
- **AI Dashboard Assistant**: A Hugging Face powered chatbot that strictly answers using the provided dashboard data.
- **Modern UI**: Tailwind CSS v4, dark mode, responsive design, and glassmorphism styling.

## Tech Stack

- React + Vite
- Tailwind CSS v4
- React Leaflet
- Recharts
- react-hot-toast
- Lucide React

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_NEWS_API_KEY=your_newsapi_key
VITE_AI_TOKEN=your_huggingface_token
```

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

## Deployment (Vercel)

This application is ready to be deployed to Vercel.

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```
   Add your environment variables during the deployment setup.
   
3. Deploy to Production:
   ```bash
   vercel --prod
   ```
