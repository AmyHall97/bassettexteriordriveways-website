# Project memory

## Product intent & audience

- Static multi-page marketing site (HTML pages) for a driveway/patio installation business (UK, GBP pricing).
- Services: driveways in Gravel, Tarmac, Concrete, Block Paving across three size tiers (Compact ~30m²/1 car, Standard ~30–50m²/2 cars, Large ~50–100m²/3–4 cars), plus Patio (£180–£220 per m²). "Bespoke" offering has been removed.
- Site includes four HTML pages, including redirect and 404 pages alongside the main content pages.
- Audience: local homeowners; trust signals include review summary ("Highly rated by local homeowners") — no third-party platform scores.

## Brand personality & voice

- Practical, trustworthy local-trades tone; uses tier names (Compact/Standard/Large) with plain-English size descriptions ("1 car", "2 cars", "3–4 cars").

## Visual design & UX direction

- Price-guide uses size-card layout; each card lists 4 material price rows; "Most popular" badge appears only on Standard.
- Price-guide page head badges (`.pg-head .badges`) use a CSS grid: desktop (≥860px) is two centered 260px columns; edits to this area are expected to be precise and single-purpose.
- Top-level `hero.webp` is the hero background; it has been replaced with a provided house image (same filename/location).
- Edits should preserve existing design/layout and card structure; new price rows styled to match card design.

## Decisions, constraints & rationale

- All Checkatrade references removed site-wide (bullets, ratings, £1,000 guarantee, meta descriptions); replaced with neutral "by local homeowners" wording.
- No percentage-based customer-share placeholders; prices are concrete GBP ranges per material/size.
- Edits are text/content-level only by default — keep design and layout intact; surgical CSS tweaks are made only when explicitly requested.
- Asset replacements must be surgical: same filename, same location, no other changes.
- Site-wide analytics: Google tag (GTM snippet) present in `<head>` of all four HTML pages, exactly one tag per page. Container was migrated from GTM-5CMNM3J8 to GTM-TVJH92T3 (async gtm.js script + gtag/dataLayer init, no `gtag('config')` line), production build verified after the change.
- Attachment pipeline limitation observed: uploaded files may not arrive as usable project files; downloading via terminal (`node` fetch to local file) worked as a workaround for hero image delivery.

## Open questions & assumptions

- Hero's role (decorative background vs focal photo) unconfirmed; currently functioning as hero background with the new house image.
- Rationale for the two-column 260px badge layout unconfirmed; treat as user-driven styling choice.
- Whether additional GTM config/triggers will be supplied later (only the async script + dataLayer init were embedded) is unknown.