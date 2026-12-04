# StudioSpace

**Live site:** https://studiospace-client.vercel.app
**REST API:** https://studiospace-server.vercel.app

StudioSpace is a peer-to-peer marketplace for creative workspaces. Studio owners publish the rooms they own — photo studios, film stages, podcast lounges, music suites and workshops — and creators book them by the hour. Everything from discovery to a downloadable PDF invoice happens inside one app.

---

## Highlights

- **Full CRUD on studios** — create, read, update and delete listings from `/add-studio`, `/my-listings` and `/studios/edit/[id]`. Ownership is enforced on the server: only the listing's author may edit or delete it, and deleting a studio cascades to its reviews, bookings and wishlist entries.
- **Real booking system** — pick a date and an hourly window, get a live price breakdown, and track the reservation from `Pending` to `Confirmed` or `Cancelled` in `/my-bookings`. Studio owners confirm or cancel bookings placed on their listings.
- **Double-booking guard (Challenge 2)** — the API rejects any request whose time range overlaps an existing `Pending` or `Confirmed` booking for that studio and date, returning `409` with the conflicting slot so the UI can show exactly what's in the way.
- **HTTPOnly JWT auth (Challenge 1)** — every mutation (`POST` / `PUT` / `PATCH` / `DELETE`) is rejected with `401` unless the request carries a signed JWT stored in an HTTPOnly cookie. The token is minted server-side, is unreadable from JavaScript, and private routes wait for the session check instead of bouncing to `/login` on reload.
- **Light / dark theme (Challenge 3)** — a toggle in the navbar persists the choice with `next-themes`, follows the system setting by default, and drives the Sonner toaster palette too.
- **Optional extras** — a printable **PDF booking invoice** generated with `jsPDF`, and a **wishlist heart** on every studio card and detail page.
- **Complete routing** — `/`, `/studios`, `/studios/[id]`, `/studios/edit/[id]`, `/add-studio`, `/my-listings`, `/my-bookings`, `/login`, `/register`, `/how-it-works`, `/about-us`, `/dashboard`, a custom 404, plus `loading.tsx` and `error.tsx` boundaries.
- **Thoughtful UX** — all feedback goes through Sonner toasts and accessible modals (no `alert()` / `confirm()`), forms show inline validation errors, the register form enforces uppercase + lowercase + 6 characters, and there is no Lorem ipsum anywhere.

## Tech stack

| Layer    | Choice |
| -------- | ------ |
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 |
| UI       | Base UI primitives, shadcn-style components, Lucide icons, Sonner |
| Backend  | Express 5, TypeScript, Zod validation, Helmet, CORS |
| Auth     | BetterAuth (MongoDB adapter) + `jose` HS256 JWT in an HTTPOnly cookie |
| Database | MongoDB |
| Extras   | `next-themes`, `jsPDF`, imgbb image uploads |

## Local setup

### 1. Server

```bash
cd studiospace-server
cp .env.example .env      # then fill in the values
npm install
npm run seed              # optional: 10 demo studios
npm run dev               # http://localhost:5000
```

### 2. Client

```bash
cd studiospace-client
cp .env.local.example .env.local   # or create it by hand
npm install
npm run dev               # http://localhost:3000
```

The client reaches the API through a Next.js rewrite (`/api/*` → `BACKEND_URL`), so both apps stay same-origin and cookies are never blocked by CORS.

### Environment variables

**Server** — see `.env.example`:

| Key | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `DATABASE_NAME` | Database name (defaults to `studiospace`) |
| `CLIENT_URL` | Frontend origin, used for CORS + BetterAuth trusted origins |
| `BETTER_AUTH_SECRET` | BetterAuth signing secret |
| `BETTER_AUTH_URL` | **Frontend** origin — keeps Google's `redirect_uri` and the session cookie on the client |
| `JWT_SECRET` | Secret for the HTTPOnly auth cookie |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth credentials |
| `PORT` | Local port (defaults to `5000`) |

**Client** — `.env.local`:

| Key | Purpose |
| --- | --- |
| `BACKEND_URL` | API origin, e.g. `http://localhost:5000` locally |
| `NEXT_PUBLIC_IMGBB_KEY` | Enables the image upload button; without it the form falls back to pasting an image URL |

Google OAuth redirect URI to register in Google Cloud Console:

```
https://studiospace-client.vercel.app/api/auth/callback/google
```

## Examiner test credentials

Two seeded accounts are ready to use:

| Account | Email | Password |
| ------- | ----- | -------- |
| Studio host | `alice@example.com` | `Password1` |
| Renter | `bob@example.com` | `Password1` |

Password rules: at least 6 characters, one uppercase and one lowercase letter.

- Sign in as **alice** to manage listings (`/my-listings`, `/add-studio`) and confirm bookings placed on her studios.
- Sign in as **bob** to book studios, manage `/my-bookings`, download invoices and save favourites.

## Routes

| Route | Description |
| ----- | ----------- |
| `/` | Home — hero, featured studios, how-it-works, guarantee |
| `/studios` | Search + category-filtered marketplace |
| `/studios/[id]` | Studio detail, booking modal, reviews, wishlist |
| `/studios/edit/[id]` | Edit a listing (owner only) |
| `/add-studio` | Publish a new listing (private) |
| `/my-listings` | Manage your listings (private) |
| `/my-bookings` | Manage your reservations, invoice, cancel (private) |
| `/dashboard` | Account overview, stats and quick actions (private) |
| `/login`, `/register` | Email/password + Google sign-in |
| `/how-it-works`, `/about-us` | Static content pages |
| `not-found.tsx`, `error.tsx`, `loading.tsx` | Custom 404, error boundary and loading UI |

## Scripts

```bash
npm run dev     # start the dev server
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```
