# Freelance portfolio — Shivansh Mishra

Client-facing freelance site with services, one production case study and three interactive demo projects.

Built with Next.js 15 (App Router), TypeScript and Tailwind CSS v4. No other runtime dependencies.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build + type check
```

## Where things live

| What | File |
|---|---|
| Copy, prices, services, FAQ, process, links | `src/lib/site.ts` |
| Case studies | `src/lib/work.ts` |
| Home page sections | `src/app/page.tsx` |
| Case study template | `src/app/work/[slug]/page.tsx` |
| Clinic booking demo | `src/app/demos/clinic/` |
| Restaurant QR ordering demo | `src/app/demos/restaurant/` |
| Gym membership demo | `src/app/demos/gym/` |
| Colours & fonts | `src/app/globals.css`, `src/app/layout.tsx` |

## Environment variables

Copy `.env.example` to `.env.local` locally, and add the same keys in Vercel → Project → Settings → Environment Variables.

| Key | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Deployed URL, used for SEO, the sitemap and link previews |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Contact form delivery. Without it, the form opens the visitor's mail app |
| `NEXT_PUBLIC_BOOKING_URL` | Cal.com / Calendly link for "Book a free call". Without it, buttons scroll to the form |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional. Overrides the WhatsApp number in `src/lib/site.ts`, e.g. `919876543210` |

## Deploy

Push to GitHub, import the repo in Vercel, set the environment variables, and deploy.
