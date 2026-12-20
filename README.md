# rzoh

**wealth from zero. learn. plan. build.**

Live at [rzoh.app](https://rzoh.app)

rzoh is a wealth building systems app that helps people learn the money basics, plan with their own numbers, and build one step at a time. This repo is the v1 site: a branded landing page with a working waitlist.

## Tech stack

- **Next.js 16** (App Router) with **TypeScript**
- **Tailwind CSS v4** with brand colors defined as theme tokens
- **Supabase** (Postgres) for the waitlist database
- **Vercel** for hosting, with automatic deploys from `main`
- Custom domain on Porkbun DNS, alongside existing email records

## How the waitlist works

1. The form is a small client component (`app/waitlist-form.tsx`) using React's `useActionState` for loading, success and error states.
2. On submit, it calls a **server action** (`app/actions.ts`) that validates and normalizes the email, then inserts it into a `waitlist` table.
3. The Supabase secret key lives only in server-side environment variables, so it never reaches the browser.

## Design decisions

- **Row Level Security on, with no public policies.** Visitors can't read or write the table directly. Only the server role can insert and read signups.
- **Duplicates handled at the database level.** The email column is `unique`. When Postgres returns a duplicate error (`23505`), the user sees a friendly "you're already on the list" message. This also avoids revealing whether a given email has signed up.
- **Source tracking.** Links like `rzoh.app?ref=instagram` save the `ref` value with each signup, so I can see which platforms bring people in.

## Run locally

```bash
npm install
```

Create `.env.local` in the project root:

```
SUPABASE_URL=your-project-url
SUPABASE_SECRET_KEY=your-secret-key
```

Then start the dev server:

```bash
npm run dev
```

Open http://localhost:3000.

## Status

v1 is live and collecting waitlist signups. More features are in progress.