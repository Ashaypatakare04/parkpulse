# ParkPulse — Smart Car Parking Management System

**Live App:** [https://parkflow-app.vercel.app/](https://parkflow-app.vercel.app/)

**ParkPulse** (also branded as **ParkFlow** in UI modules) is a real-time, serverless car parking management system built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Firebase (Authentication & Cloud Firestore)**.

## Key Features

- **Real-Time Slot Availability**: Live Firestore listeners (`onSnapshot`) keep slot status (`available` / `occupied`) synchronized across driver and administrator dashboards while preventing duplicate active bookings per driver.
- **Live Billing Meter & Automated Exit Engine**: Tracks elapsed duration and computes charges dynamically (`baseFee + ceil(hours) * hourlyRate`, defaulting to ₹10 base + ₹5/hr, minimum 1 hour), with coupon support (`FIRSTTIME50`, `WEEKENDPARK`) and 18% GST.
- **Multi-Mode Checkout & Digital QR Exit Pass**: Supports ParkPulse Wallet, UPI (GPay / PhonePe), and Credit/Debit Cards, freeing the slot and issuing a 15-minute QR exit pass (`PARKPULSE_EXIT_PASS`).
- **Admin Command Center**: Live utilization rate, daily & lifetime INR revenue, 7-day Pulse Analytics charts, historical slot-usage Facilities Heatmap, slot inventory management, active booking monitor, and user role management.
- **SEO & GEO Ready**:
  - **Technical SEO**: Next.js Metadata API (`metadataBase`, `title.template`, Open Graph, Twitter cards, canonical URLs), `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/manifest.ts`, and dynamic `opengraph-image.tsx` / `twitter-image.tsx` via `next/og`. Private `/dashboard/*` and `/admin/*` routes are marked `noindex, nofollow`.
  - **GEO (Generative Engine Optimization)**: Server-rendered landing content (`src/app/page.tsx`) with Schema.org JSON-LD (`WebSite`, `SoftwareApplication`, `FAQPage`, and optional `ParkingFacility`), `public/llms.txt` for AI assistants, and explicit crawler allowances in `robots.ts`.
  - **Local / Geographic Signals**: Optional `NEXT_PUBLIC_FACILITY_*` environment variables inject `geo.*` meta tags and `ParkingFacility` `PostalAddress` / `GeoCoordinates` structured data.

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and configure your Firebase project credentials plus optional SEO/GEO settings:
   ```env
   NEXT_PUBLIC_SITE_URL="https://parkflow-app.vercel.app"
   NEXT_PUBLIC_FACILITY_CITY=""
   NEXT_PUBLIC_FACILITY_REGION=""
   NEXT_PUBLIC_FACILITY_COUNTRY="IN"
   NEXT_PUBLIC_FACILITY_LAT=""
   NEXT_PUBLIC_FACILITY_LNG=""
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:4000](http://localhost:4000).

4. **Production build**:
   ```bash
   npm run build
   npm run start
   ```
