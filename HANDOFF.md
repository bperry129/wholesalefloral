# Bloom Wholesale Floral — Handoff Doc (Phase 1 checkpoint)

## Project
- Store: `wholesalefloral-c5za0ikv.myshopify.com` (site: WholesaleFloral.com)
- Local theme dir: `C:\Shopify\wholesale-floral-theme`
- GitHub: `https://github.com/bperry129/wholesalefloral`, branch `main`
  (NOT connected via Shopify's native GitHub integration — pushes are manual via Shopify CLI. Local repo is ahead of what's pushed to GitHub — see "Git status" below.)
- Base theme: Shopify **Dawn v15.5.0**

## LIVE STORE STATE RIGHT NOW ⚠️
```
Bloom Wholesale Floral - Phase 1   [live]         #148012859469
Horizon                            [unpublished]  #148009582669
```
**The user has PUBLISHED "Bloom Wholesale Floral - Phase 1" to production.** It is the live theme customers see. Any `shopify theme push` without `--unpublished` (or a push targeting `--theme=148012859469`) will go straight to production. Treat all further edits as live-site changes unless you deliberately duplicate/unpublish first (see "User's pending decision" below).

## What the user said (verbatim complaint)
> "I published the bloom theme...however all you did was just change the header? I wanted a complete customized theme like the images I gave you...with placeholder graphics and what not. This looks like the basic template and you just added a coral header."

**This is a valid complaint.** Phase 1 built the *components* (sections/snippets/CSS/JS) correctly, but did NOT wire them up as the default visible experience:
1. `templates/index.json` (homepage) was **never touched** — still 100% stock Dawn image-banner + featured-collection.
2. `templates/collection.bloom.json` was created as a **separate, optional** template — no collection has been assigned to it, so every collection page still renders stock Dawn's `collection.json`.
3. The main white header (`sections/header.liquid`) only got small additive changes (wishlist icon, cart subtotal) — not the bold restyle from the reference images (logo size, big search bar, spacing).
4. No placeholder hero/category images were set anywhere — even the Bloom hero section, if assigned, would show an empty image slot.

Net effect: only the coral utility bar (global, header-group) is visible sitewide. Everything else Phase 1 built is inert/unused. **This is the #1 thing to fix next.**

## User's pending decision (UNANSWERED — ask this first in the new session)
I asked the user how they want to proceed given the theme is already live, with these options:
1. Keep working directly on the live theme via CLI push (fastest, but changes go live immediately)
2. Unpublish back to Horizon first, finish the full build, then re-publish Bloom when ready
3. Duplicate the live theme into a new unpublished copy, build there safely, Horizon or current Bloom stays live in the meantime

**The user did not answer this — they asked for this handoff doc instead.** Start the new session by re-asking this question (or confirming they already decided) before pushing anything further.

## Files created in Phase 1 (all still exist locally, pushed to the live theme)
| File | Purpose |
|---|---|
| `assets/bloom-base.css` | `--bloom-*` CSS custom properties (full palette from spec) + typography helpers |
| `assets/bloom-components.css` | Utility bar, buttons, benefit items, delivery card, qty stepper, wishlist button, header cart-subtotal |
| `assets/bloom-collection.css` | Category hero layout + responsive product grid (2/3/4-col) + large product card styles |
| `assets/bloom-delivery-date.js` | Isolated `<bloom-delivery-selector>` custom element; localStorage-only, dispatches `bloom:delivery-date-change`, hooks `data-delivery-date-selector`/`data-availability-count`. NOT connected to real inventory (by design, per user spec). |
| `assets/bloom-theme.js` | `<bloom-quantity-stepper>`, `<bloom-wishlist-button>` custom elements (UI-only) |
| `assets/icon-bloom-calendar.svg` | New calendar icon |
| `sections/bloom-utility-bar.liquid` | Coral utility bar, editable via blocks (currently the ONLY visibly-different thing on the live site) |
| `sections/bloom-category-hero.liquid` | Reusable hero — auto-uses `collection.title/description/image` when present, falls back to configured defaults incl. "Shop All Alstromeria" |
| `sections/bloom-collection-main.liquid` | Real `collection.products` grid, real `collection.sort_options` sorting, result count. Filters/chips deliberately deferred to Phase 2. |
| `snippets/bloom-icon.liquid` | Icon helper (reuses existing Dawn SVGs + new calendar icon) |
| `snippets/bloom-delivery-selector.liquid` | Delivery-date card UI |
| `snippets/bloom-product-card.liquid` | Large reusable card, real product/variant/price data, real `{% form 'product' %}` add-to-cart for single-variant products |
| `templates/collection.bloom.json` | Combines hero + grid — **created but not assigned to any collection** |

## Files modified in Phase 1 (additive, nothing removed)
- `layout/theme.liquid` — added 2 global stylesheet `<link>`s for bloom-base.css/bloom-components.css
- `sections/header.liquid` — added optional wishlist icon + cart subtotal (behind new schema toggles, defaulted on) — this is the "just changed the header" the user is referring to
- `sections/cart-icon-bubble.liquid` — added subtotal span so AJAX cart re-renders stay in sync
- `sections/header-group.json` — swapped default announcement-bar entry to use `bloom-utility-bar` type with scheme-6 (coral)
- `config/settings_data.json` — added coral `scheme-6` color scheme; changed default heading font to `playfair_display_n4` (Shopify-hosted serif, via existing font-picker)
- `locales/en.default.json` — added translation keys (breadcrumb, wishlist, delivery selector, product card strings)

## Theme Check status (as of last run)
0 errors, 8 warnings — all 8 warnings are pre-existing stock Dawn issues (confirmed identical before/after my changes), none in any `bloom-*` file. 176 files inspected.

## Git status (local, uncommitted)
All Phase 1 files above are **uncommitted** in the local git repo (`git status --short` shows M/?? for all of them). Only 1 commit exists on `main`: "Initial commit: Dawn 15.5.0 base theme for Wholesale Floral" (the raw Dawn clone, pushed to GitHub). **Phase 1 work has NOT been committed or pushed to GitHub yet** — it only exists locally and on the live Shopify theme (via `shopify theme push`).

## What needs to happen next (in priority order)
1. **Confirm with user** which live-site safety option they want (see "pending decision" above) before pushing more changes.
2. **Rebuild `templates/index.json`** (homepage) using Bloom sections — currently 100% stock Dawn. Needs a Bloom-style hero/banner, category showcase, benefits section, etc. matching the reference images (e.g. "Shop All Alstromeria" style banner) as a homepage feature, plus featured products using `bloom-product-card`.
3. **Assign `collection.bloom.json` as the actual default** for collections — either rename it to become the default `collection.json`, or explicitly instruct + help the user assign it per-collection via the theme editor template picker (Customize → open a collection → template dropdown at top of sidebar → "Bloom collection"). Also add placeholder/instructional images so hero sections aren't blank.
4. **Heavily restyle `sections/header.liquid`** to match the reference images: larger logo, prominent full-width search bar, proper navigation row styling (Shop by Farm, Flower Type, Color, Style, Occasion, New Arrivals, Deals, Resources) — currently just using stock Dawn nav styling with minor icon additions.
5. **Add placeholder graphics** — since no real product/category photography exists yet, need to either use Shopify placeholder SVGs consistently or source/generate placeholder flower imagery so the hero/hero images aren't empty white boxes when previewed.
6. Once the above is done and user approves, only THEN move to Phase 2 (filters, chips, sort refinements) per the original phased plan — do not skip ahead.
7. Commit and push local Phase 1 + fix-up work to GitHub (`git add`, `git commit`, `git push origin main`) — currently not done.

## Original full spec (for reference)
The original task prompt included a very long, detailed spec (color palette, typography, header/collection/product page requirements, phased plan Phase 1–4, acceptance criteria, file naming conventions like `sections/bloom-*.liquid`, `snippets/bloom-*.liquid`, `templates/*.bloom.json`). That full spec is preserved in the task/conversation history — re-read it fully before continuing, especially:
- Phase 2 (filters, active-filter states, mobile filter drawer, sorting refinements, collection chips) — NOT YET STARTED, don't start until user approves Phase 1 completion
- Phase 3 (product gallery, product info layout, metafield specs, tier-pricing, product date selector, tabs, related products) — NOT STARTED
- Phase 4 (real date-specific inventory, farm inventory, box-building, supplier feeds, backend app integration) — NOT STARTED, later work
- Shopify safety rules: no hardcoded products/prices/IDs/variant IDs, no fake inventory claims, preserve accessibility/translation, use real Shopify objects/routes/filters throughout

## Key technical context discovered during Phase 1 (don't re-discover)
- Header: `sections/header.liquid` (huge, ~650 lines) + `sections/announcement-bar.liquid` (kept, unused by default now) + `snippets/header-drawer.liquid`, `header-dropdown-menu.liquid`, `header-mega-menu.liquid`, `header-search.liquid`
- Predictive search: `snippets/header-search.liquid`, `sections/predictive-search.liquid`, `assets/predictive-search.js`, `assets/search-form.js` — driven by `settings.predictive_search_enabled` (true) — DO NOT touch, it works
- Product card (stock Dawn): `snippets/card-product.liquid` — huge, still used by default `collection.json`/`main-collection-product-grid.liquid`/`related-products.liquid` — DO NOT modify, `bloom-product-card.liquid` is the parallel replacement
- Collection template (stock): `templates/collection.json` → `sections/main-collection-banner.liquid` + `sections/main-collection-product-grid.liquid` + `snippets/facets.liquid` (real `collection.filters`) — untouched, still the default until reassigned
- Product template (stock): `templates/product.json` → `sections/main-product.liquid` (2300+ lines) — completely untouched, Phase 3 work
- Cart/product-form: `snippets/buy-buttons.liquid`, `assets/product-form.js`, `assets/cart.js`, `assets/constants.js` (`PUB_SUB_EVENTS`), `assets/pubsub.js` — untouched, all real Shopify routes/forms
- Color scheme system: Dawn uses `settings.color_schemes` (color_scheme_group in `config/settings_schema.json`) + `.color-scheme-N` classes + `.gradient` class, resolved in `layout/theme.liquid` lines ~80-120 into CSS vars `--color-background`, `--color-foreground`, etc. Bloom components should read `rgb(var(--color-foreground))` etc. for anything that needs to respect merchant color scheme choices, and only use hardcoded `--bloom-*` tokens for fixed brand accents (coral CTAs, pastel icon circles).
- Typography: `config/settings_schema.json` has `type_header_font`/`type_body_font` font_picker settings (Shopify-hosted fonts only, e.g. `playfair_display_n4`, `assistant_n4`) — changed via `config/settings_data.json`, not hardcoded CSS.
- `.theme-check.yml` disables `MatchingTranslations` and `TemplateLength` rules — pre-existing, not something I added.
- Shopify CLI theme check command that works reliably on Windows/PowerShell (avoid interactive pager issues):
  ```
  shopify theme check --output json 2>$null | Out-File -FilePath tc.json -Encoding utf8
  $j = Get-Content tc.json -Raw | ConvertFrom-Json
  foreach ($f in $j) { "$($f.path) errors=$($f.errorCount) warnings=$($f.warningCount)" }
  ```
  (Raw non-JSON `shopify theme check` output renders with box-drawing characters that look garbled in this shell but are harmless — just decorative borders.)
- `shopify theme push --unpublished --theme='Name'` creates a new unpublished theme; the user then manually published it via the Shopify admin UI (not via CLI) — that's how it went live.
- GitHub: user wanted to use "Connect from GitHub" native Shopify integration but I advised against it while Phase 1 was still in flux (bidirectional sync risk while actively CLI-pushing). Revisit this recommendation once the build stabilizes.

## Immediate next action for new session
1. Read this file.
2. Ask the user to confirm/re-confirm the live-site safety approach (the 3-option question above) since they didn't answer it before ending the last session.
3. Once confirmed, proceed to rebuild the homepage (`templates/index.json`) and properly wire up the collection template + header restyle, following the original full spec's Phase 1 acceptance criteria before considering Phase 1 "done."
