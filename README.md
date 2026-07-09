# TW2IST — Coffee & Morsel

Flavors Beyond Basic · Salalah, Oman

A production-ready website built with **Next.js 14 (App Router) + React + TypeScript + Tailwind CSS + Framer Motion**.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

Deploy to **Vercel** or **Netlify** with zero config — just import the repo.

## Editing content (no code knowledge needed)

Everything the café owner will ever want to change lives in **one file**:

```
content/site.ts
```

- Menu categories, items and **prices**
- **Opening hours**, address, phone, email
- **Instagram** handle/link, **WhatsApp** number, Google Maps link
- Gallery order and captions, Instagram grid posts
- Our Story text

Change a value, save, redeploy. The layout adapts automatically.

## Replacing the hero video

Drop your film into:

```
public/videos/hero.mp4
```

No code changes needed. Until the video exists, the storefront photograph
(`public/images/storefront.jpg`) plays the hero role. Keep the video under
~10 MB, 1080p, muted-friendly (it autoplays silently).

## Replacing photos

All photography lives in `public/images/`. To swap a picture, replace the file
and keep the same name — or add a new file and update its path in
`content/site.ts`.

## Fonts

- **Afacad Flux** loads automatically from Google Fonts.
- **Respondent** (the handwritten accent) is a licensed font: place
  `Respondent.woff2` (and optionally `.woff`) in `public/fonts/` and it
  activates instantly. Until then, an elegant handwritten fallback is used.

## Structure

```
app/            pages (home, story, menu, gallery, loyalty, partner, visit)
components/     UI — hero, nav, loader, menu explorer, masonry gallery, forms
content/site.ts all editable content
public/images/  café photography
public/videos/  hero.mp4 (replaceable)
```

## Accessibility & performance

- Semantic landmarks, labeled forms, visible keyboard focus
- `prefers-reduced-motion` respected across all animations
- Lazy-loaded, pre-optimized imagery (~100–300 KB each)
- SEO metadata + Open Graph on every route
