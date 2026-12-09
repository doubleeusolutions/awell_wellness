# Awell — React + TypeScript Website

Independent React, TypeScript, Vite, Tailwind CSS, and Framer Motion wellness website inspired by luxury hospitality aesthetics, featuring local fonts, imagery, and iconography.

## Tech Stack

- React 19 + TypeScript
- Vite + `@tailwindcss/vite`
- Framer Motion (`framer-motion`)
- Lucide React (`lucide-react`)
- Playwright for cross-viewport screenshot comparison & functional verification

## Project Structure

```text
public/
  fonts/        # Locally bundled Playfair Display, Lato, Geist, Inter woff2 fonts
  icons/        # Local SVG brand marks, process illustrations, social icons
  images/       # Downloaded photography and decorative foliage assets
src/
  animations/   # Shared easing curves, viewport triggers, and motion variants
  components/
    layout/     # Fixed Navbar + fullscreen drawer, dark espresso Footer
    sections/   # Hero, WhyChooseUs, OurProcess, Testimonials, Services, Team, Booking, FAQ
    ui/         # RollingButton, RollingLink, OdometerCounter, AnimatedHeading, Icons
  data/         # Structured copy, pricing, therapist profiles, FAQ entries
  styles/       # Local @font-face declarations, CSS custom properties, global styles
  App.tsx
  main.tsx
```

## Installation & Commands

```bash
npm install
npm run dev        # Start local Vite dev server
npx tsc --noEmit   # Type-check TypeScript project
npm run build      # Create production bundle in dist/
npm run preview    # Serve production dist/ build locally
```

## Booking Form Behavior

The Booking section performs strict client-side validation on Name, Email, Phone Number, and Service Selection. Because no backend endpoint is connected, valid submissions do not simulate backend confirmation and instead direct guests to Awell contact channels.

## Deployment (Vercel)

Includes `vercel.json` configured for Vite static builds outputting to `dist/`.
