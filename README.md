# Sentinel OS

**One Platform to Monitor, Manage and Protect an Entire Smart City.**

Sentinel OS is a smart-city management dashboard that gives administrators a single console for monitoring city services — traffic, hospitals, citizen complaints, and city-wide analytics — in real time.

## Tech Stack

- **React 19** + **Vite** — UI and build tooling
- **React Router DOM** — client-side routing
- **Context API** — auth, theme, and notification state
- **Axios** — API/service layer
- **Recharts** — analytics charts
- **Leaflet + OpenStreetMap** (via react-leaflet) — live city map
- **React Icons** + hand-authored SVGs — iconography
- Plain CSS (no Tailwind/Bootstrap/MUI) — custom dark, glassmorphic design system

## Getting Started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

```bash
npm run build      # production build -> dist/
npm run preview    # preview the production build locally
```

## Project Structure