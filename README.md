# OurFarm - Agricultural E-Commerce Platform

A modern, Progressive Web App (PWA) e-commerce platform for the Nigerian agricultural market, connecting farmers with suppliers, equipment dealers, and service providers.

## 🚀 Tech Stack

### Frontend

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Zustand** - State management
- **React Query** - Server state management
- **PWA** - Installable app experience

### Backend

- **NestJS** - TypeScript Node.js framework
- **PostgreSQL** - Relational database
- **TypeORM** - Database ORM
- **Redis** - Caching layer
- **JWT** - Authentication

## 📁 Project Structure

```
ourfarm/
├── frontend/          # Next.js application
│   ├── app/          # App router pages
│   ├── components/   # Reusable components
│   ├── lib/          # Utilities and API client
│   └── stores/       # Zustand state stores
├── backend/          # NestJS API
│   └── src/
│       ├── auth/     # Authentication module
│       ├── products/ # Products module
│       ├── orders/   # Orders module
│       └── database/ # Database schema
└── image.png         # Platform logo
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL 14+
- Redis (optional for development)

### Frontend Setup

```bash
cd frontend
npm install
cp .env.local.example .env.local
# Edit .env.local with your configuration
npm run dev
```

The frontend will run on `http://localhost:3000`

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
npm run start:dev
```

The backend API will run on `http://localhost:3001`
API documentation available at `http://localhost:3001/api/docs`

### Database Setup

```bash
# Create database
createdb ourfarm

# Run schema
psql ourfarm < backend/src/database/schema.sql
```

## 🎨 Features

### For Buyers (Farmers)

- Browse products by category
- Real-time search and filtering
- Secure payment with Paystack
- Order tracking
- Wishlist functionality
- Product reviews and ratings
- Mobile-first PWA experience

### For Sellers

- Product listing management
- Inventory tracking
- Order management
- Sales analytics
- Payment tracking with escrow

### Platform Features

- 96-hour escrow payment protection
- Verified seller badges
- Multi-language support (planned)
- Push notifications
- Offline browsing capability

## 🔐 Environment Variables

### Frontend (.env.local)

```
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=your_key
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud
```

### Backend (.env)

```
DATABASE_URL=postgresql://user:pass@localhost:5432/ourfarm
JWT_SECRET=your_secret
PAYSTACK_SECRET_KEY=your_key
```

## 📱 PWA Features

- Installable on mobile and desktop
- Offline product browsing
- Push notifications for orders
- App-like navigation
- Fast loading with caching

## 🚢 Deployment

### Frontend (Vercel)

```bash
vercel deploy
```

### Backend (Railway/Render)

```bash
# Push to GitHub and connect to Railway/Render
git push origin main
```

## 📄 License

Private - All rights reserved

## 👥 Support

For support, email support@ourfarm.ng
