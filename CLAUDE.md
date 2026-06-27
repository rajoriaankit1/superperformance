# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Important: Non-standard versions

**Next.js 16** is used here — this has breaking changes from prior versions. Before writing any Next.js code, read the relevant guide in `node_modules/next/dist/docs/`. Heed deprecation notices.

**NextAuth v5 beta** (`next-auth@5.0.0-beta.31`) has a substantially different API from v4. Auth config lives in `src/lib/auth.ts` and exports `{ handlers, auth, signIn, signOut }`.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Build for production (does NOT auto-generate Prisma client)
npm run lint     # Run ESLint
```

**Vercel production build** runs `npx prisma generate && npm run build` — if you add models, generate the client locally with `npx prisma generate`.

**Database migrations:**
```bash
npx prisma migrate dev   # Apply migrations and regenerate client
npx prisma studio        # Open Prisma Studio GUI
```

## Architecture

This is a Next.js App Router application (all routes under `src/app/`). The landing page (`src/app/page.tsx`) imports and assembles all marketing section components. There is no client-side routing between marketing sections — it's a single-page layout.

### Auth flow

- `src/lib/auth.ts` — NextAuth config (Credentials + optional Google OAuth)
- `src/app/api/auth/[...nextauth]/route.ts` — NextAuth handler
- `src/app/api/auth/register/route.ts` — User registration (bcrypt hashes password)
- `src/components/SessionWrapper.tsx` — wraps the app in `SessionProvider`
- Protected routes call `auth()` from `src/lib/auth.ts` server-side and redirect to `/login`
- JWT strategy: `plan` and `planExpiry` are embedded in the token and surfaced via `session.user`

### Payment flow

- `src/app/api/payment/create-order/route.ts` — creates a Razorpay order, saves it to `Payment` table with status `"created"`
- `src/app/api/payment/verify/route.ts` — verifies Razorpay HMAC signature, updates `Payment` status and `User.plan` + `User.planExpiry`
- `src/components/PaymentButton.tsx` — client component that loads the Razorpay checkout script
- Instamojo routes (`instamojo-create`, `instamojo-webhook`) exist as an alternative payment processor but are not the primary path

### Database

PostgreSQL (Neon) in production, configured via `DATABASE_URL`. A local `dev.db` (SQLite) file exists but is not used — the app is hardcoded to PostgreSQL in `prisma/schema.prisma`.

Models: `User` (with `plan`: `"free"` | `"momentum"` | `"champion"`, `planExpiry`), `Account`, `Session`, `VerificationToken`, `Payment`.

### Key env vars

```
DATABASE_URL
NEXTAUTH_SECRET
NEXTAUTH_URL
GOOGLE_CLIENT_ID        # optional
GOOGLE_CLIENT_SECRET    # optional
RAZORPAY_KEY_ID
RAZORPAY_KEY_SECRET
NEXT_PUBLIC_RAZORPAY_KEY_ID
```

## Deployment

Deployed on Vercel (Mumbai region `bom1`). Config in `vercel.json`.
