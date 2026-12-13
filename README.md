# Desire Collective Barbados

Website for an interior design and property care studio in Barbados. Images are illustrative.

- Home page with services, portfolio, about, reviews and FAQ
- Four-step enquiry form at `/get-started`

Built with Next.js 14, React 18 and Tailwind CSS.

## Run locally

Needs Node.js 22 or newer.

```bash
npm install
npm run dev
```

The site opens at `http://localhost:3000`. It runs without any setup, using the built-in text.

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
