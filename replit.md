# Collive - Student Accommodation Marketplace

## Overview
Collive is a full-stack marketplace that helps students find accommodation abroad near their universities. Students can search housing by city, university, or country, view property details, and send booking inquiries.

## Tech Stack
- **Frontend**: React 19 + Vite + TypeScript, Tailwind CSS v4, shadcn/ui, wouter routing, TanStack Query
- **Backend**: Express.js (Node.js), TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Blue & yellow color palette, Plus Jakarta Sans + Inter fonts

## Architecture
```
client/src/           - React frontend
  components/layout/  - Navbar, Footer
  components/ui/      - shadcn/ui components
  pages/              - Page components (Home, Search, PropertyDetails, StudentDashboard, OwnerDashboard, AdminPanel)
  lib/                - API client, query client, utilities
server/               - Express backend
  index.ts            - Server entry point
  routes.ts           - API route definitions
  storage.ts          - Database storage layer (Drizzle)
  db.ts               - Database connection
  seed.ts             - Seed data for properties
shared/
  schema.ts           - Drizzle schema (users, properties, bookings, reviews)
```

## Database Schema
- **users**: id, name, email, password, role (student/owner)
- **properties**: id, title, city, country, pricePerWeek, roomType, description, imageUrl, amenities, university, distanceToUni, rating, reviewCount, ownerId
- **bookings**: id, userId, propertyId, checkIn, checkOut, status, message
- **reviews**: id, userId, propertyId, rating, comment

## API Routes
- `GET /api/properties` - List properties (with ?search= and ?city= query params)
- `GET /api/properties/:id` - Get single property
- `POST /api/properties` - Create property
- `GET /api/bookings` - List all bookings
- `POST /api/bookings` - Create booking inquiry
- `PATCH /api/bookings/:id/status` - Update booking status
- `GET /api/properties/:id/reviews` - Get reviews for a property
- `POST /api/reviews` - Create review
- `GET /api/admin/stats` - Admin dashboard stats
- `GET /api/users` - List all users

## Pages
1. `/` - Homepage with hero, city cards, featured properties from DB
2. `/search` - Search/filter properties from DB with sidebar filters
3. `/property/:id` - Property details with booking form (creates real bookings)
4. `/dashboard/student` - Student booking management
5. `/dashboard/owner` - Owner property management
6. `/admin` - Admin panel with live stats from DB
