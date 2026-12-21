# AGENTS.md — VitalDrop Client

This file contains repo-specific guidance for OpenCode agents. Every line below answers "Would an agent likely miss this without help?"

## Setup

```bash
npm install
cp .env.example .env.local
```

- **Start the API server first.** The client fetches via `credentials: "include"` (httpOnly session cookies). If the API is unreachable or `NEXT_PUBLIC_API_URL` is missing, requests fail with an explicit `ApiRequestError` instead of a generic "Network request failed".
- Set `NEXT_PUBLIC_API_URL` to point at the API including `/api` (default `http://localhost:5000/api`).
- `NEXT_PUBLIC_IMAGEBB_API_KEY` is required for ImageBB avatar uploads in the dashboard profile.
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
- **Image upload**: Uses ImageBB via `NEXT_PUBLIC_IMAGEBB_API_KEY`. The key is client-side only (non-secret).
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
- `src/components/donations/*` — cards, filters, form, detail, donate modal, PDF export.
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
- For Vercel: import `client/`, set `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_IMAGEBB_API_KEY` in Project Settings.

## Authentication Setup

### Better Auth Configuration
The app uses [Better Auth](https://better-auth.com/) for authentication with the following setup:

- **Email/Password**: Enabled via `emailAndPassword` in the server config (`server/src/config/auth.ts`)
- **Google OAuth**: Supported through Better Auth's Google provider integration
- **Session management**: Sessions use httpOnly cookies with `credentials: "include"` on the client

### Google OAuth Setup Requirements
To enable Google Sign-In, configure the following environment variables on the server:

```env
# Google Cloud Console > APIs & Services > Credentials
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

**Steps to configure Google OAuth:**

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to **APIs & Services > Credentials**
4. Click **Create credentials > OAuth client ID**
5. Select **Web application** as the application type
6. Set the authorized redirect URI to: `http://localhost:5000/api/auth/google/callback` (for development)
7. For production, add your Vercel/Vercel domain URL as an authorized redirect URI
8. Note the generated **Client ID** and **Client Secret**
9. Add them to your server's environment variables as `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`

### Client-Side Usage
Google Sign-In is initiated through the Better Auth flow. The client provides a `Sign in with Google` button that redirects to the Google OAuth consent screen, and after successful authentication, the user is redirected to the dashboard.

**Important:** The `NEXT_PUBLIC_API_URL` must be set correctly (default `http://localhost:5000/api`) for the OAuth callbacks to work, as Better Auth uses the API base URL for session management.

### Current Authentication Flow
1. **Sign Up**: Register with email/password → redirected to Sign In page (not auto-logged in)
2. **Sign In**: Email/password → redirected to dashboard based on role
3. **Google Sign-In**: Redirect to Google consent screen → redirected to dashboard
4. **Log Out**: Securely ends session → redirects to Sign In page

## Verification checklist (run in this order)

1. `npm run typecheck` — then `npm run lint` — then `npm test` — then `npm run build`. All must pass.
2. API health: `GET /api/health` should report `status: "ok"` and `database: "connected"`.
3. Register, reload `/dashboard`, confirm session survives reload.
4. Create a request, browse `/donations`, open details and confirm donate modal transitions status to `inprogress`.
5. Sign in as admin/volunteer and verify stats, user management, status controls and charts.
6. Complete an SSLCommerz sandbox checkout and verify the funding record updates.
7. Ask the assistant a question and confirm the medical disclaimer appears.
8. Submit the homepage contact form, search donors while signed out, and download a request PDF.