# Desire Collective Barbados

Website for an interior design and property care studio in Barbados. Images are illustrative.

- Home page with services, portfolio, about, reviews and FAQ
- Four-step enquiry form at `/get-started`
- Private admin for reading enquiries and editing the site's text and photos

Built with Next.js 14, React 18, Tailwind CSS and Supabase.

## Run locally

Needs Node.js 22 or newer.

```bash
npm install
npm run dev
```

The site opens at `http://localhost:3000`. It runs without any setup, using the built-in text, but **enquiries are not saved until Supabase is connected**.

## Connect Supabase

1. Create a Supabase project.
2. Run [`supabase/schema.sql`](supabase/schema.sql) in its SQL editor.
3. Copy `.env.example` to `.env.local` and fill in `SUPABASE_URL` and `SUPABASE_SECRET_KEY`.
4. Restart the dev server.

The secret key gives full access to the database. Never commit it or prefix it with `NEXT_PUBLIC_`.

## Admin

Set `ADMIN_PASSWORD` (at least 12 characters), then open `http://admin.localhost:3000` on the same computer and sign in. Enquiries appear there.

In production, also set `ADMIN_HOST` and `ADMIN_ALLOWED_IPS`; with no allowed addresses, nobody can open the admin. See [`.env.example`](.env.example) for the rules.

## Emails

New enquiry alerts, visitor confirmations and follow-up reminders are sent with [Resend](https://resend.com). Set `RESEND_API_KEY`, `EMAIL_FROM` and `LEADS_EMAIL`; without them enquiries are still saved, but no email is sent.

Reminders run daily from the schedule in `vercel.json`, so they need Vercel and `CRON_SECRET`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm test` | Unit tests |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
