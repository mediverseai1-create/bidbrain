# BidBrain

AI media buyer for Meta ads. Next.js 16 (Webpack build), Supabase, Gemini, Stripe payment links.

## Local setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in.
3. Run `supabase/schema.sql` in the Supabase SQL Editor.
4. `npm run dev`

## Deploy on Hostinger (Node.js Web App, GitHub integration)
| Setting | Value |
|---|---|
| Framework | Next.js |
| Node.js | 22 |
| Package manager | npm |
| Build command | `npm run build` |
| Start command | `npm run start` |
| Output directory | `.next` |

Add every variable from `.env.example` in Hostinger's environment variable settings **before the first build** (the `NEXT_PUBLIC_*` values are baked in at build time).

## After deploying
- Supabase > Authentication > URL Configuration: set Site URL to your domain and add `https://your-domain/**` to redirect URLs.
- Stripe: add a webhook to `https://your-domain/api/stripe-webhook` for `checkout.session.completed`, then set `STRIPE_WEBHOOK_SECRET`.
- Custom domain: attach it to the web app in hPanel, point DNS as hPanel instructs, and enable SSL.
