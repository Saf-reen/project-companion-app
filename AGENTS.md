> [!NOTE]
> This project was originally scaffolded with [Lovable](https://lovable.dev), then
> split into a `frontend/` + `backend/` layout with accounts and a paid plan.
> It has since been simplified into a single static site with no backend: a
> free QR code generator with no sign-up, no accounts and no database,
> monetized by directly-sold on-site advertising instead of subscriptions.
> The repo is now just this one Vite + React app at its root — there is no
> `frontend/` or `backend/` subfolder.

## Project layout

- This repo _is_ the app: Vite + React + TanStack Router SPA. There is no
  backend, no server-side rendering, and nothing to deploy besides the
  static `dist/` build output.

## Architecture rules

- The QR generator is fully client-side: content is encoded directly into the
  QR image in the browser and never leaves the device. There is no usage
  limit, no plan tiers and no account system — everything is free and
  unlimited.
- QR codes must encode content directly — never an internal redirect — so
  they never expire and don't depend on any server staying up.
- Pages are TanStack Router file routes in `src/routes/` (no `src/pages`),
  because the framework's router is fixed.
- `/` is the marketing landing page; the generator home lives at `/home`, so
  first-time visitors see the pitch before the tool.
- Monetization is on-site advertising, not subscriptions: both directly-sold
  ads and Google AdSense. Ad placements are rendered by
  `src/components/ads/AdSlot.tsx`, which for each slot shows (in order) a
  direct-sold advertiser from `AD_SLOTS`, otherwise a real AdSense ad unit
  from `ADSENSE_SLOTS` via `src/components/ads/AdSenseUnit.tsx`, otherwise an
  "advertise with us" placeholder linking to `/advertise` (both config
  records live in `src/config/config.ts`). The AdSense loader script and
  publisher id are in `index.html`/`ADSENSE_CLIENT`; an ad unit must also be
  created in the AdSense dashboard before a slot's `ADSENSE_SLOTS` entry does
  anything. `advertise-example` on `/advertise` is deliberately never given
  an `ADSENSE_SLOTS` entry, since it exists to show prospective advertisers
  an empty placement.
- Advertiser and general inquiries are handled entirely on-site
  (`/advertise` and `/contact`) via a form that opens a prefilled `mailto:`
  link — there is no contact-form backend and no phone-based intake.
- `src/lib/storage.ts` and account/plan/usage services were removed along
  with the backend; don't reintroduce localStorage-backed plan/usage gating
  without discussing it first, since the product is intentionally free and
  unlimited now.
