# ALX Listing App

A modern property listing and booking platform built with Next.js and TypeScript. This application allows users to browse, filter, and book various types of properties, with a focus on a seamless and intuitive user experience.

## Features

- **Property Listings:** Browse a wide range of properties, including apartments, villas, cabins, and more.
- **Advanced Filtering:** Use filters and search to find properties that match your preferences.
- **Property Details:** View detailed information, images, and reviews for each property.
- **Booking System:** Book properties directly through the app with a streamlined booking form and order summary.
- **Cancellation Policy:** Transparent cancellation policies for each booking.
- **Responsive Design:** Fully responsive layout for desktop and mobile devices.
- **Reusable Components:** Modular React components for easy maintenance and scalability.

## Project Structure

- `components/`
  - `booking/` – Booking form, order summary, and cancellation policy components.
  - `common/` – Reusable UI elements like buttons, cards, filters, and search bar.
  - `layout/` – Header, footer, and layout wrappers.
  - `property/` – Property detail and review section components.
- `constants/` – Shared constants for the app.
- `interfaces/` – TypeScript interfaces for data modeling.
- `pages/`
  - `index.tsx` – Home page with property listings and filters.
  - `booking/` – Booking-related pages.
  - `property/[id].tsx` – Dynamic property detail pages.
  - `api/` – API routes (e.g., `hello.ts`).
- `public/assets/` – Images, icons, and SVGs for property types and UI.
- `styles/` – Global CSS styles.

## Getting Started

1. **Install dependencies:**
	```bash
	npm install
	```

2. **Run the development server:**
	```bash
	npm run dev
	```

3. **Open your browser:**
	Visit [http://localhost:3000](http://localhost:3000) to view the app.

## Tech Stack

- **Framework:** Next.js (TypeScript)
- **Styling:** CSS Modules (see `styles/globals.css`)
- **Linting:** ESLint
- **Icons & Images:** Custom assets in `public/assets/`

## Customization

- Add or update property images and icons in `public/assets/`.
- Modify or extend property types and filters in `constants/index.ts`.
- Update UI components in `components/common/` for branding or new features.

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.
