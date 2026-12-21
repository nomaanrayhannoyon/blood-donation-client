# Deployment notes

## Build-time environment

Next.js inlines `NEXT_PUBLIC_*` values at build time. Set these before `npm run build`:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_URL` | API base URL including `/api` |
| `NEXT_PUBLIC_APP_URL` | Public client origin (used by payment return URLs) |
| `NEXT_PUBLIC_IMAGEBB_API_KEY` | ImageBB upload key |

Never put secret keys in `NEXT_PUBLIC_*` variables. The server owns `BETTER_AUTH_SECRET`, `JWT_SECRET`, SSLCommerz and OpenAI credentials.

## Node deployment

```bash
npm ci
npm run build
npm start
```

Serve behind a TLS-terminating reverse proxy. The client relies on httpOnly session cookies from the API, so the browser must reach both origins over HTTPS with CORS `credentials: true` on the server.

## Vercel

Import the `client/` directory as a standalone project, set the three public variables in Project Settings, and use the default Next.js build command. No serverless functions are required.

## Verification checklist

1. `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` all pass.
2. `/api/health` on the deployed API reports `status: "ok"` and `database: "connected"`.
3. Register, reload `/dashboard`, and confirm the session survives reload.
4. Create a request, browse `/donations`, open details and confirm the donate modal transitions status to `inprogress`.
5. Sign in as admin/volunteer and verify stats, user management, status controls and daily/weekly/monthly charts.
6. Complete an SSLCommerz sandbox checkout and verify the funding record updates.
7. Ask the assistant a question and confirm the medical disclaimer appears.
8. Submit the homepage contact form, search donors while signed out, and download a request PDF.
