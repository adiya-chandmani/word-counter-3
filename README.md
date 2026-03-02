# Word Counter

Fast, privacy-friendly **online word counter**.

Counts:
- Words
- Characters (with spaces)
- Characters (no spaces)
- Sentences (simple heuristic)
- Paragraphs

## Tech

- Next.js (App Router) + TypeScript
- Static-first pages where possible
- `robots.txt` + `sitemap.xml` via Next.js metadata routes

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run start
```

## Environment

Set `NEXT_PUBLIC_SITE_URL` for correct canonical URLs, robots host, and sitemap URLs.

Example:

```bash
NEXT_PUBLIC_SITE_URL=https://word-counter.example
```

## AdSense (placeholder)

Do **not** add AdSense until the domain is approved/ready.

Later, when the site is stable and the domain is eligible:
- Add AdSense script + ad units
- Ensure privacy policy is updated (cookies/ads)
- Add a cookie consent banner if required by your region
