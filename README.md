# Saffron Table — Restaurant & Reservation Website

A complete, responsive restaurant website built with **React + TypeScript + Vite**, featuring a filterable menu and a working table-reservation form with instant confirmation.

## 🔗 Live Demo

**[▶ View the live website](https://adxamit2-collab.github.io/restaurant-reservation-website/)**

## Features

- Sticky navigation and full-screen hero section
- Menu rendered from typed data (`src/data/menu.ts`) with category filters (Main / Grill / Vegetarian / Dessert)
- Reservation form built with React state — name, phone, date, guests and time slot — with an on-page confirmation message
- Fully responsive, mobile-first layout
- Component-based architecture with TypeScript interfaces for menu items and reservations

## Tech Stack

- React 19
- TypeScript
- Vite
- Plain CSS (no UI libraries)

## Run Locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (default http://localhost:5173).

For a production build:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Header.tsx          # Sticky top navigation
│   ├── Hero.tsx            # Hero section with call-to-action
│   ├── MenuSection.tsx     # Menu with category filter state
│   ├── MenuCard.tsx        # Single dish card
│   ├── ReservationForm.tsx # Booking form + confirmation state
│   └── Footer.tsx
├── data/
│   └── menu.ts             # Menu items, guest options, time slots
├── types.ts                # MenuItem, ReservationFormData, ConfirmedReservation
├── App.tsx                 # Page composition
├── main.tsx                # App entry point
└── index.css               # Global styles (cream / gold / serif theme)
```

Deployed automatically to GitHub Pages via the workflow in `.github/workflows/deploy.yml` on every push to `main`.
