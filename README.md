# Bassett Exterior Services: Driveway Price Guide Funnel

A two-page lead funnel built with plain HTML, CSS and vanilla JS, bundled by Vite and served by a Cloudflare Worker.

| URL | File | Purpose |
|---|---|---|
| `/` | `index.html` | Page 1: opt-in. GHL survey sits in the hero. |
| `/price-guide` | `price-guide.html` | Page 2: guide-price cards plus the GHL 15-minute call calendar. |
| `/guide-price` | `guide-price.html` | Redirects to `/price-guide`. |
| anything else | `404.html` | Not-found page. |

Every file sits at the top level, with no folders. Keep it that way, because GitHub's web upload flattens folders.

## Commands
```
npm install
npm run dev       # local dev server (clean URLs rewritten by vite.config.js)
npm run build     # outputs dist/
npm run preview   # serves dist/ with the same rewrites
npx wrangler deploy
```

## Placeholders to replace (search for `PLACEHOLDER`)
These are all on Page 2 (`price-guide.html`):
- **Guide prices:** `£X,XXX – £X,XXX` for Compact, Standard and Large. Bespoke says "Priced at your free quote".
- **Sales stats:** `X% of our customers…` on all 4 cards.

## Verify before launch
- **Checkatrade 9.67/10** and the **£1,000 guarantee (T&Cs apply)** were taken from Bassett's Checkatrade profile in December 2026. Re-check the score before spending on ads.
- **Tier sizes** (1 car / up to 30m², 2 cars / 30–50m², 3–4 cars / 50–100m², 100m²+) are proposed bands. Confirm them with the client.
- **Driveway finishes:** only block paving is confirmed by reviews. The "What affects your price" copy stays generic on purpose.
- **Hero image:** `hero.webp` is a generated block-paving texture under a dark overlay. Replace it with a real photo of a Bassett driveway (same file name, about 1920×1100 WebP) when the client supplies one.
- No public liability insurance claim is made, because Checkatrade lists it as unverified.

## Rules (do not break when editing)
- No phone numbers, emails, addresses, `tel:` or `mailto:` links anywhere.
- Page 1: every button goes to `#form`. No links to other pages. No prices.
- Page 2: every button goes to `#calendar`. The calendar section is always visible.
- Footer: plain text only, with no links and no coverage area.
- Paste GHL embeds verbatim.
