# VitalDrop Client

Next.js 15 App Router frontend for the VitalDrop blood donation platform. TypeScript, Tailwind CSS v4, Shadcn UI, Better Auth session cookies and a typed API service layer.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev      # http://localhost:3000
```

`NEXT_PUBLIC_API_URL` must point at the API including `/api` (default `http://localhost:5000/api`). Avatar upload uses the authenticated `POST /api/upload/avatar` endpoint (the server holds `IMGBB_API_KEY`); the AI assistant and SSLCommerz payment flows are also backed by the server.

Start the API before the client. If the API is unreachable or `NEXT_PUBLIC_API_URL` is missing, requests fail with an explicit message instead of a generic "Network request failed". For local development the server's `CLIENT_URL` must match the client origin (default `http://localhost:3000`); otherwise CORS will block browser requests.

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Development server (Turbopack) |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm test` | Vitest unit/component tests |

## Routes

- `/` — public homepage with hero banner, real featured requests, process, CTA and contact form
- `/login`, `/register` — authentication (guarded against signed-in users)
- `/donations` — public pending requests with district/blood-group filters
- `/donations/[id]` — authenticated request details and donate confirmation modal
- `/donors` — public donor search by blood group, district and upazila
- `/dashboard` — protected overview with recent 3 requests
- `/dashboard/requests`, `/new`, `/[id]/edit` — donor request CRUD, filters and pagination
- `/dashboard/profile` — profile view/edit with ImageBB avatar upload
- `/dashboard/funding` — funding statistics, history and SSLCommerz checkout
- `/dashboard/admin` — platform statistics and management shortcuts
- `/dashboard/volunteer` — donor/funding/request statistics and request status management
- `/dashboard/admin/users` — block/unblock, promote to volunteer/admin
- `/dashboard/admin/requests`, `/dashboard/volunteer` — manage all requests and statuses

## Architecture

- `src/lib/api.ts` — generic client (`get/post/patch/delete`), `credentials: "include"`, JSON envelope unwrapping, `ApiRequestError`.
- `src/services/*` — modular domain services (auth, users, donations, directory, admin, funding, chat, contact, volunteer, upload).
- `src/contexts/auth-context.tsx` — session restore via `getSession`, JWT via `issueToken`, loading state, `refresh()` and `signOut()`.
- `src/components/auth/*` — forms, route guards, logout.
- `src/components/dashboard/*` — role-aware sidebar, overview, profile.
- `src/components/donations/*` — cards, filters, form, detail, donate modal.
- `src/components/admin/*`, `volunteer/*`, `funding/*`, `chat/*`, `directory/*`, `home/*` — remaining feature UI.
- `src/types/*` — API response and domain types; `src/constants/locations.ts` holds Bangladesh geography.

## Testing & deployment

`npm test` runs Vitest with jsdom and Testing Library. For deployment, build with `npm run build` and serve with `npm start`; set `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_APP_URL` at build time. ImageBB, AI and payment keys stay on the server. See [DEPLOYMENT.md](./DEPLOYMENT.md).
