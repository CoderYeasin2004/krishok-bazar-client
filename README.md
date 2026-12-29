# Krishok Bazar – Frontend

Krishok Bazar is a farm-to-home harvest pre-order platform that connects farmers directly with buyers. Buyers can explore upcoming harvest batches, check product details, and place pre-orders through the platform.

This repository contains the frontend application, where buyers, operators, and administrators can access their respective features through a simple and responsive interface.

## Live Website

https://krishok-bazar-client.vercel.app

## GitHub Repository

https://github.com/CoderYeasin2004/krishok-bazar-client

## Features

- User registration and login.
- Google authentication.
- Separate dashboards for buyers, operators, and administrators.
- Browse available harvest batches.
- View detailed information about crops and harvest batches.
- Place and manage pre-orders.
- Online payment through SSLCommerz.
- Operator dashboard for managing harvest batches.
- Admin dashboard for managing users, crops, operators, and transactions.
- AI-powered Harvest Assistant using Google Gemini.
- English and Bangla language support.
- Light and dark theme.
- Responsive design for mobile, tablet, and desktop.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Motion
- Lucide Icons
- Better Auth

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/CoderYeasin2004/krishok-bazar-client.git
```

Go to the project directory:

```bash
cd krishok-bazar-client
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:5000
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Run the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Build for Production

```bash
npm run build
```

To start the production server locally:

```bash
npm run start
```

## Project Structure

```text
krishok-bazar-client/
├── app/
├── components/
├── hooks/
├── lib/
├── public/
├── package.json
└── README.md
```

## Backend

The frontend communicates with the Krishok Bazar backend API.

Backend repository:
https://github.com/CoderYeasin2004/krishok-bazar-server

## Deployment

The frontend is deployed on Vercel.

Live URL: https://krishok-bazar-client.vercel.app

