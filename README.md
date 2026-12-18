# ss-transport-india

Official web platform and dispatch inquiry portal for **S S Transport** — Pan-India Full Truckload (FTL), Closed Container (BharatBenz), and Heavy Open-Body Lorry (Ashok Leyland) transport services based in Veerakkalpudur, Mettur Dam, Salem, Tamil Nadu.

## Tech Stack
- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling & Motion:** Tailwind CSS v4, custom CSS 3-layer tokens, Motion (`motion/react`)
- **Icons & Validation:** Lucide React, Zod

## Routes
- `/` — 50/50 Split Hero, Pinned `01/02/03` Dispatch Showcase, Verified Track Record & Tilted Marquee, 8-Category Explorer, Interactive Fleet Photo Fan Deck
- `/services` — Fleet & Services specifications, cargo configurations, and operational FAQ
- `/shippers` — Shipper solutions, Mettur Dam headquarters map, and corporate FAQ
- `/corridors` — Pan-India highway lanes linking Salem/Mettur with South, West, North & East India
- `/about` — Company profile, verified statutory credentials (`GSTIN: 33FMQPS2722N1ZE`), and fleet gallery
- `/knowledge` & `/knowledge/[slug]` — Freight & logistics operator guides
- `/updates` — Filterable fleet & milestone updates
- `/contact` — 2-Step validated Freight Quote Wizard (`POST /api/quotes`) with pre-filled WhatsApp summary dispatch
- `/portal/login` & `/portal/dashboard` — **SS DispatchPro** dark-mode shipper preview portal

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
