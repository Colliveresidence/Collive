# Collive - Student Accommodation Marketplace

## Overview
Collive is a full-stack marketplace that helps students find accommodation abroad near their universities. Students can search housing by city, university, or country, view property details, and send booking inquiries.

## Tech Stack
- **Frontend**: React 19 + Vite + TypeScript, Tailwind CSS v4, shadcn/ui, wouter routing, TanStack Query
- **Backend**: Express.js (Node.js), TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Auth**: Passport.js (local strategy) + express-session + bcryptjs
- **Styling**: Blue & yellow color palette, Plus Jakarta Sans + Inter fonts

## Architecture
```
client/src/           - React frontend
  components/layout/  - Navbar, Footer
  components/ui/      - shadcn/ui components
  pages/              - Page components (Home, Search, PropertyDetails, StudentDashboard, OwnerDashboard, AdminPanel, Login, Signup)
  lib/                - API client, query client, auth context, utilities
server/               - Express backend
  index.ts            - Server entry point
  auth.ts             - Passport.js auth setup, session config, auth routes
  routes.ts           - API route definitions
  storage.ts          - Database storage layer (Drizzle)
  db.ts               - Database connection
  seed.ts             - Seed data for properties
shared/
  schema.ts           - Drizzle schema (users, properties, bookings, reviews)
```

## Authentication
- Session-based auth using Passport.js local strategy
- Passwords hashed with bcryptjs
- Auth routes: POST /api/auth/signup, POST /api/auth/login, POST /api/auth/logout, GET /api/auth/me
- Frontend AuthProvider context in client/src/lib/auth.tsx
- Seed users: maria@collive.com (owner) and john@student.com (student), both with password "password123"

## Database Schema
- **users**: id, name, email, password, role (student/owner)
- **properties**: id, title, city, country, pricePerWeek, roomType, description, imageUrl, amenities, university, distanceToUni, rating, reviewCount, ownerId
- **bookings**: id, userId, propertyId, checkIn, checkOut, status, message
- **reviews**: id, userId, propertyId, rating, comment

## API Routes
- `POST /api/auth/signup` - Create account (auto-login after)
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/logout` - Logout (destroy session)
- `GET /api/auth/me` - Get current user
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
7. `/login` - Login page
8. `/signup` - Signup page with role selection (student/owner)
