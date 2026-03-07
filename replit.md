# Collive - Student Accommodation Marketplace

## Overview
Collive is a full-stack marketplace that helps students find accommodation abroad near their universities. Students can search housing by city, university, or country, view property details, and send booking inquiries.

## Tech Stack
- **Frontend**: React 19 + Vite + TypeScript, Tailwind CSS v4, shadcn/ui, wouter routing, TanStack Query
- **Backend**: Express.js (Node.js), TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Auth**: Replit Auth (OpenID Connect) via passport — supports Google, GitHub, X, Apple, email login
- **Styling**: Blue & yellow color palette, Plus Jakarta Sans + Inter fonts

## Architecture
```
client/src/           - React frontend
  components/layout/  - Navbar, Footer
  components/ui/      - shadcn/ui components
  hooks/              - use-auth.ts (Replit Auth hook)
  pages/              - Page components (Home, Search, PropertyDetails, StudentDashboard, OwnerDashboard, AdminPanel)
  lib/                - API client, query client, auth-utils, utilities
server/               - Express backend
  index.ts            - Server entry point
  replit_integrations/auth/ - Replit Auth module (DO NOT MODIFY)
  routes.ts           - API route definitions
  storage.ts          - Database storage layer (Drizzle)
  db.ts               - Database connection
  seed.ts             - Seed data for properties
shared/
  schema.ts           - Drizzle schema (re-exports auth, defines properties, bookings, reviews)
  models/auth.ts      - Replit Auth schema (users, sessions tables — DO NOT MODIFY)
```

## Authentication (Replit Auth)
- Login: navigate to /api/login (OIDC flow, no custom forms)
- Logout: navigate to /api/logout
- Get current user: GET /api/auth/user (uses isAuthenticated middleware)
- Frontend hook: useAuth() from @/hooks/use-auth
- User fields: id, email, firstName, lastName, profileImageUrl, createdAt, updatedAt

## Database Schema
- **users**: id, email, first_name, last_name, profile_image_url, created_at, updated_at (managed by Replit Auth)
- **sessions**: sid, sess, expire (managed by Replit Auth)
- **properties**: id, title, city, country, pricePerWeek, roomType, description, imageUrl, amenities, university, distanceToUni, rating, reviewCount, ownerId
- **bookings**: id, userId, propertyId, checkIn, checkOut, status, message
- **reviews**: id, userId, propertyId, rating, comment

## API Routes
- `GET /api/login` - Begin Replit Auth login flow
- `GET /api/logout` - Begin logout flow
- `GET /api/auth/user` - Get current authenticated user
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

## API Routes (additional)
- `PATCH /api/auth/profile` - Update user profile (firstName, lastName) — requires auth
- `GET /api/my/bookings` - Get current user's bookings — requires auth

## Pages
1. `/` - Homepage with hero, city cards, featured properties from DB
2. `/search` - Search/filter properties from DB with sidebar filters
3. `/property/:id` - Property details with booking form (creates real bookings)
4. `/dashboard` - User dashboard (requires auth) with tabs: My Bookings, Messages, Payment, Settings/Edit Profile
5. `/dashboard/owner` - Owner property management
6. `/admin` - Admin panel with live stats from DB
