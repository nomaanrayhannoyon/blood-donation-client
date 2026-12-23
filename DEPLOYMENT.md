# Deployment notes

## Architecture

- **Frontend:** Next.js on Vercel (`client/`, `vercel.json`).
- **Backend:** Express 5 + TypeScript on Render (`server/`, `render.yaml`), health check `/api/health`.
- **Database:** MongoDB Atlas (reuse the existing project database; do not delete data).

No secrets are stored in Git. All `NEXT_PUBLIC_*` values are inlined into the client bundle at build time; everything else lives only on Render.

## 1. Render (API first)

Create a **Web Service** from `server/render.yaml` (or import the `server/` repo manually):

```bash
npm ci && npm run build   # Build Command
npm start                 # Start Command (PORT=10000)
```

Set these **Environment Variables** in the Render dashboard (never commit them):

| Variable | Value / source |
|---|---|
| `NODE_ENV` | `production` |
| `PORT` | `10000` (Render default) |
| `MONGODB_URI` | Existing MongoDB Atlas connection string; allow Render egress in Atlas Network Access |
| `CLIENT_URL` | Your Vercel origin, e.g. `https://vitaldrop.vercel.app`; comma-separate multiple frontend origins for CORS and Better Auth `trustedOrigins` (the first origin is used for payment redirects) |
| `BETTER_AUTH_URL` | Your Render origin, e.g. `https://vitaldrop-api.onrender.com` (no trailing slash) |
| `BETTER_AUTH_SECRET` | Distinct ≥32-char random secret |
| `JWT_SECRET` | Different ≥32-char random secret |
| `SSLCOMMERZ_STORE_ID` / `SSLCOMMERZ_STORE_PASSWORD` | SSLCommerz **sandbox** credentials |
| `SSLCOMMERZ_IS_LIVE` | `false` (do not enable live payments without approval) |
| `OPENAI_API_KEY` | Funded OpenAI or OpenRouter (`sk-or-`) key; `sk-or-` keys are routed automatically to `https://openrouter.ai/api/v1/chat/completions` |
| `IMGBB_API_KEY` | ImageBB API key for the server-side avatar upload proxy |

Verify `https://<render-host>/api/health` returns `status: "ok"` and `database: "connected"`.

## 2. Vercel (Client)

Import `client/` as a standalone project and set these at build time:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_API_URL` | `https://<render-host>/api` (include `/api`, no trailing slash) |
| `NEXT_PUBLIC_APP_URL` | `https://<vercel-host>` (no trailing slash) |

`vercel.json` uses `npm ci` and `npm run build`. Do **not** put ImageBB, OpenAI, SSLCommerz, JWT, or database secrets in `NEXT_PUBLIC_*`.

## 3. External callbacks

- **SSLCommerz sandbox** merchant portal → API/callback whitelist:
  `https://<render-host>/api/funding/success`, `/fail`, `/cancel`, `/ipn`.
  These are generated from `BETTER_AUTH_URL` in `createCheckout`; make sure `BETTER_AUTH_URL` matches your public Render URL.
- **CORS:** `CLIENT_URL` must exactly match the Vercel origin; cookies use `credentials: "include"`, `httpOnly`, `sameSite: "none"`, and `secure` in production so Vercel → Render cross-site requests carry the session cookie (HTTPS required on both origins).

## 4. Verification checklist

1. `npm run typecheck`, `npm run lint`, `npm test`, `npm run build` all pass on both client and server.
2. `/api/health` reports `status: "ok"`, `database: "connected"`.
3. Register, reload `/dashboard`, confirm session survives reload.
4. Create a request, browse `/donations`, open details and confirm the donate modal transitions status to `inprogress`.
5. Promote your own registered account to admin using `server/ADMIN_SETUP.md`, then sign in as admin/volunteer and verify role-based dashboards, charts, user management and status controls.
6. Complete an SSLCommerz **sandbox** checkout and verify funding history and total funding update.
7. Ask the assistant a question and confirm the medical disclaimer appears.
8. Submit the homepage contact form, search donors while signed out, and upload an avatar.
