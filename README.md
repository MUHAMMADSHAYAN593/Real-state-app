# Restate

Restate is a React Native real estate app built with Expo Router, NativeWind, Express, and MongoDB. It includes demo Google-style auth, Mongo-backed property listings, search and filtering, a featured listings section, and a property details screen with agent, facilities, gallery, location, and review sections.

## Features

- Demo sign-in flow with session handling
- MongoDB-backed property catalog
- Featured and recommended property feeds
- Search by query
- Filter by property type
- Dynamic property details screen
- Seed script for local development data

## Tech Stack

- Expo
- React Native
- Expo Router
- TypeScript
- NativeWind
- Express
- MongoDB

## Project Structure

- `app/` app routes and screens
- `components/` reusable UI components
- `lib/` auth, property fetching, hooks, and seed data
- `server/` Express API server
- `constants/` static UI constants and icons

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Add a `.env.local` file

```env
MONGODB_URI=mongodb://localhost:27017/real_state_db
MONGODB_DB_NAME=restate
EXPO_PUBLIC_AUTH_API_URL=http://localhost:3001
AUTH_PORT=3001
```

3. Seed the database

```bash
npm run db:seed
```

4. Start the API server

```bash
npm run auth:server
```

5. Start the Expo app

```bash
npm start
```

## Available Scripts

- `npm start` runs Expo
- `npm run android` opens Android
- `npm run ios` opens iOS
- `npm run web` opens web
- `npm run auth:server` starts the Express server
- `npm run db:seed` seeds MongoDB with sample property data
- `npm run lint` runs linting

## MongoDB Notes

You do not need to create collections manually. The seed script creates and populates the main collections automatically:

- `agents`
- `reviews`
- `galleries`
- `properties`

The auth server also uses:

- `users`
- `sessions`

## Main API Endpoints

- `GET /health`
- `POST /auth/google-login`
- `GET /auth/me`
- `POST /auth/sign-out`
- `GET /properties/latest`
- `GET /properties`
- `GET /properties/:id`

## App Flow

1. Sign in with the demo auth flow
2. Browse featured listings and recommendations
3. Search properties by text
4. Filter by category
5. Open a property to view full details

## Status

This project is set up for local development with seeded MongoDB data and a lightweight Express backend. It is a strong starter for a full real estate product with saved listings, booking flows, messaging, and production auth.
