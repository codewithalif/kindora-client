# KINDORA — Small Acts. Greater Impact.

KINDORA is a community events & social impact platform where volunteers discover and join
clean-ups, tree plantations, food distributions, blood donation camps and more — and organisers
create and manage their own events.

Live site: _URL will be added after Vercel deployment_

## Features

- Browse and search upcoming community events, filtered by category (Cleanup, Plantation, Donation, Blood Donation, Education, Food Distribution, Other)
- Create, edit and delete your own events (ownership enforced on the server)
- Join events with duplicate- and past-event protection, with a live volunteer count
- Email/password + Google OAuth authentication via Better Auth, with signed JWTs for API calls
- Personal profile with a Community Impact Dashboard (events created / joined / upcoming, from real database data)
- Light/dark theme with persistence, loading skeletons, toasts, custom confirm dialogs and empty/error states

## Technologies

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS + shadcn-style UI components + Lucide icons
- React Hook Form + Zod validation
- Better Auth (client) · Express + MongoDB (server, separate `../server` app)

## Installation

```bash
# 1. Server (in ../server)
cp .env.example .env   # fill MONGODB_URI, BETTER_AUTH_SECRET, optionally Google OAuth
npm install
npm run dev            # http://localhost:5000

# 2. Client (here)
cp .env.example .env.local
npm install
npm run dev            # http://localhost:3000
```

## Environment setup

Client (`.env.local`):

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Express server URL, e.g. `http://localhost:5000` |
| `NEXT_PUBLIC_APP_URL` | This app's URL, e.g. `http://localhost:3000` |

Server credentials (`MONGODB_URI`, `BETTER_AUTH_SECRET`, Google OAuth) belong only in
`../server/.env` — see `../server/.env.example` and the root README for where to obtain each one.
