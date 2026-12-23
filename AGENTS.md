# AGENTS.md — VitalDrop Client

This file contains repo-specific guidance for OpenCode agents. Every line below answers "Would an agent likely miss this without help?"

## Setup

```bash
npm install
cp .env.example .env.local
```

- **Start the API server first.** The client fetches via `credentials: "include"` (httpOnly session cookies). If the API is unreachable or `NEXT_PUBLIC_API_URL` is missing, requests fail with an explicit `ApiRequestError` instead of a generic "Network request failed".
- Set `NEXT_PUBLIC_API_URL` to point at the API including `/api` (default `http://localhost:5000/api`).
- Avatar uploads go through `POST /api/upload/avatar`; the server holds `IMGBB_API_KEY` (never a `NEXT_PUBLIC_` secret).
- `NEXT_PUBLIC_APP_URL` defaults to `http://localhost:3000`; must match the server's `CLIENT_URL` for CORS.

> **Order matters**: Start the API before running `npm run dev`. Without it, the client will show explicit connection errors but the agent may mistake them for network problems.

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Development server (Turbopack, http://localhost:3000) |
| `npm run build` | Production build (inlines `NEXT_PUBLIC_*` env vars) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` — **run before test/lint in that order** |
| `npm test` | Vitest run with jsdom |

## Key Conventions

- **API client** (`src/lib/api.ts`): All calls use `credentials: "include"` for session cookies. The client provides `apiClient.get/post/patch/delete` and `ApiRequestError` class. Always handle `ApiRequestError` — it means the API is down or env is misconfigured.
- **Better Auth session**: `authService.getSession()` restores the session via `getSession` endpoint. `authService.signOut()` posts to `/auth/sign-out`.
- **Services** (`src/services/*`): Modular domain services (auth, users, donations, funding, etc.) wrap `apiClient`. Import from `@/services` index.
- **Path aliases**: `@/*` resolves to `src/*` (tsconfig `paths`). Imports should use `@/...` not relative `../../...`.
- **Image upload**: Client sends a base64 data URL to `POST /api/upload/avatar`; the server validates and uploads to ImageBB using `IMGBB_API_KEY`.
- **TypeScript strict**: `strict: true` in tsconfig. `skipLibCheck: true` — do not edit lib types.

## Testing

```bash
npm test
```

- Runs Vitest with jsdom and Testing Library.
- Setup file: `src/test/setup.ts` (adds `@testing-library/jest-dom/vitest`).
- Tests run in jsdom; no real browser needed.
- **Integration tests require the API server running** — services make real HTTP calls via `apiClient`.
- Vitest config is in `vitest.config.ts`; alias `@` maps to `src/`.

## Architecture (quick reference)

- `src/lib/api.ts` — generic client with `unwrapResponse`, error handling, URL building.
- `src/services/*` — domain services; each exports an object with functions.
- `src/contexts/auth-context.tsx` — session restore via `getSession`, JWT via `issueToken`, loading state, `refresh()` and `signOut()`.
- `src/components/auth/*` — forms, route guards, logout.
- `src/components/dashboard/*` — role-aware sidebar, overview, profile.
- `src/components/donations/*` — cards, filters, form, detail, donate modal.
- `src/types/*` — API response and domain types; `src/constants/locations.ts` holds Bangladesh geography.
- `src/constants/*.ts` — small constant files (home, navigation, user, locations).

## Build & Deploy

```bash
npm ci
npm run build
npm start
```

- Next.js inlines `NEXT_PUBLIC_*` values at build time.
- **Never** put secret keys in `NEXT_PUBLIC_*` variables — only public, non-secret values.
- The server owns `BETTER_AUTH_SECRET`, `JWT_SECRET`, SSLCommerz and OpenAI credentials.
- For Vercel: import `client/`, set `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_APP_URL` in Project Settings.

## Authentication Setup

### Better Auth Configuration
The app uses [Better Auth](https://better-auth.com/) for authentication with the following setup:

- **Email/Password**: Enabled via `emailAndPassword` in the server config (`server/src/config/auth.ts`)
- **Session management**: Sessions use httpOnly cookies with `credentials: "include"` on the client

### Current Authentication Flow
1. **Sign Up**: Register with email/password → redirected to Sign In page (not auto-logged in)
2. **Sign In**: Email/password → redirected to dashboard based on role
3. **Log Out**: Securely ends session → redirects to Sign In page

## Verification checklist (run in this order)

1. `npm run typecheck` — then `npm run lint` — then `npm test` — then `npm run build`. All must pass.
2. API health: `GET /api/health` should report `status: "ok"` and `database: "connected"`.
3. Register, reload `/dashboard`, confirm session survives reload.
4. Create a request, browse `/donations`, open details and confirm donate modal transitions status to `inprogress`.
5. Sign in as admin/volunteer and verify stats, user management and status controls.
6. Complete an SSLCommerz sandbox checkout and verify the funding record updates.
7. Ask the assistant a question and confirm the medical disclaimer appears.
8. Submit the homepage contact form and search donors while signed out.