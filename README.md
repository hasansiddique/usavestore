# Usave Convenience Store website

A static single-page website for Usave Convenience Store at 4a Cullen Road, East Kilbride, Glasgow G75 0ET, built with React and Next.js.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Update store details

Edit `src/data/store.ts` to change the shop name, address, phone, email, opening hours, product categories, and services.

## Static build

```bash
npm run build
```

The static site is written to the `out` folder and can be hosted on any static file host.

## Cloudflare Workers

This site is deployed as static assets on the `usavestore` Worker.

```bash
npm run deploy
```

Cloudflare build settings:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Root directory: `/`
