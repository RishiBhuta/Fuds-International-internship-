# Fuds Technician Dashboard — Prototype

A frontend prototype built for a Technician Dashboard assignment, designed for **Fuds International**, a Mumbai-based CCTV, networking, access control, and AV installation company. This is a take-home prototype submitted as part of an internship application — not an official Fuds International product.

Field technicians juggle multiple service jobs a day, often on a phone, often mid-commute. This dashboard is built around one question: *what does a technician need to see and do, in what order, to get through their day?*

## What it does

- **Today view** — a technician's day at a glance: jobs left, distance to cover, and the single next job to act on, pinned front and center.
- **Job lifecycle management** — every job moves through a real state machine: `Assigned → Travelling → Reached → Working → Completed`, with one tap to advance each stage.
- **Full job & customer context** — address, contact, service type, real pricing, and request notes on every job.
- **Job completion capture** — photo upload, technician notes, and an on-screen customer signature pad.
- **Digital service certificate** — on completion, a printable/downloadable certificate is generated automatically. Jobs tied to Fuds' CCTV backup & Form 65B certification service surface that compliance context explicitly.
- **Search & filtering** across the full job list, by customer, job code, or area.
- **Profile & settings** — technician identity, certifications, weekly performance, and notification preferences.

## Why it looks the way it does

Fuds installs enterprise security and AV hardware (CP Plus, HID, Honeywell, Aruba) — this isn't a consumer smart-home brand, so the UI leans toward a calm, professional register: charcoal and warm paper tones, a restrained amber accent used only where it earns attention, and a status stepper as the one recurring visual device, because job progression is the one place a step-by-step indicator is actually justified.

## Tech stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS v4** — design tokens defined in `globals.css`
- **Framer Motion** — entrance and stagger animations
- **Lucide** for icons
- No backend — all data is realistic mock data in `src/lib/mock-data.ts`, and job state updates live in React state for the session

## Running it locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` — it redirects to `/dashboard`.

## Project structure

```
src/
  app/            → routes: /dashboard, /jobs, /jobs/[id], /profile, /settings
  components/
    layout/        → sidebar, mobile nav, app shell
    dashboard/      → today hero, next job card, weekly performance panel
    jobs/           → job cards, status stepper, completion flow, certificate
    ui/             → button, card, badge, switch primitives
  lib/            → types, mock data, shared status/icon mappings
```

## Known limitations (by design, for a frontend prototype)

- No backend or persistence — refreshing resets any in-session status changes
- No authentication or multi-user support
- Notifications and customer messaging are simulated, not real

## Possible next steps

- Persist job state via a real backend and auth
- Push notifications for new/urgent job assignments
- Offline support for low-connectivity job sites
- Route optimization across a technician's job queue
