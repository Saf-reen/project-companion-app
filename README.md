# QRForge

A free, unlimited QR code generator. No sign-up, no accounts, no database —
QR codes are generated entirely in the browser. The site is monetized through
on-site advertising rather than subscriptions.

This repo is a single static site: Vite + React + TanStack Router. It builds
to a static `dist/` folder that can be hosted anywhere (Netlify, Vercel static
hosting, S3 + CloudFront, GitHub Pages, etc.) — no server required.

## Development

```sh
npm install
npm run dev     # starts the SPA on http://localhost:5173
npm run build   # builds the static site to dist/
```

## Advertising

Ad placements are plain, hand-configured entries in
[`src/config/config.ts`](src/config/config.ts) (`AD_SLOTS`) — add an image
URL and link once a business is onboarded via the `/advertise` page. There's
no ad server or third-party ad network involved.
