# Parent Palate

Parent Palate is a demo-ready MVP that helps new and expecting parents pick recipes, auto-generate a grocery cart, and hand off delivery or pickup orders to partner marketplaces.

## Features
- DoorDash-like IA with Home, Search, Cart, Orders, Profile navigation.
- Household onboarding and dietary preferences.
- Recipe feed, detail, and upload flow with ingredient parsing.
- Auto-scaled ingredient cart, dedupe, and substitution suggestions.
- Partner handoff layer with deep links for Instacart, Uber Eats, DoorDash, and generic options.
- Demo mode toggle (mocked orders).

## Tech stack
- Next.js (App Router) + TypeScript + Tailwind CSS
- Prisma + SQLite
- Vitest for logic tests

## Getting started

```bash
npm install
```

Create a `.env` file:

```bash
DATABASE_URL="file:./prisma/dev.db"
DEMO_MODE="true"
```

Run migrations and seed demo data:

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

Start the app:

```bash
npm run dev
```

## Demo notes
- Partner integrations are handled via deep links and handoff screens only.
- Orders are mocked; no real payments are processed.

## Testing

```bash
npm run test
```
