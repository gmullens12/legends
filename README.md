# Legends & Rookies LLC — Next.js Starter

A clean, mobile-friendly storefront for selling Pokémon & Sports cards. Built with **Next.js 14**, **React 18**, and **Tailwind CSS**. No external UI kits required.

## Features
- Product grid with categories & search
- Add-to-cart with a slide-out cart drawer
- New arrivals, Sell-to-us form, Upcoming drops
- About, policies, newsletter, contact
- Ready for Vercel deployment

## Quick Start (Local)
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Deploy on Vercel
1. Create a GitHub repo (public) and upload this project.
2. In Vercel, click **New Project** → import the repo → **Deploy**.
3. Add a custom domain when ready.

## Notes
- Product data is mocked in `src/app/page.tsx` (arrays at the top). Swap with real data or CMS.
- Checkout button is a placeholder. Connect Stripe or Shopify as next step.
