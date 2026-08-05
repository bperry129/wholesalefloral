# Bloom Wholesale Floral — Handoff Doc (Overlay checkpoint)

## Project
- Store: `wholesalefloral-c5za0ikv.myshopify.com` (site: WholesaleFloral.com)
- Local theme dir: `C:\Shopify\wholesale-floral-theme`
- GitHub: `https://github.com/bperry129/wholesalefloral`, branch `main`
  (NOT connected via Shopify's native GitHub integration — pushes are manual via Shopify CLI.)
- Base theme: Shopify **Dawn v15.5.0**

## LIVE STORE STATE RIGHT NOW ⚠️
```
Horizon                            [live]           #148009582669
Bloom Wholesale Floral - Phase 1   [unpublished]     #148012859469
```
The user unpublished the Phase 1 custom build and republished **Horizon** as the live theme.
Horizon is currently what customers see. Do NOT push to `#148009582669` or otherwise touch the
live theme without explicit instruction. All further work should go to a new/duplicate
**unpublished** theme until the user is ready to review and publish.

## What changed in this session — Bloom overlay installed (Phase 1 custom build reverted)
The user provided a separately-authored "Bloom Shopify overlay" package
(`C:\Users\bperr\Downloads\bloom-shopify-overlay\bloom-shopify-overlay`) and asked to install it
on top of the Dawn base **instead of** continuing the earlier Phase 1 hand-built Bloom components.

Steps taken:
1. Reverted all Phase 1 custom-Bloom edits back to stock Dawn (`git checkout d2a62cc --`) for:
   `config/settings_data.json`, `layout/theme.liquid`, `locales/en.default.json`,
   `sections/cart-icon-bubble.liquid`, `sections/header-group.json`, `sections/header.liquid`,
   `snippets/header-dropdown-menu.liquid`, `templates/collection.json`, `templates/index.json`.
2. Deleted Phase 1-only files that have no equivalent in the overlay (old bloom CSS/JS/sections/snippets):
   `assets/bloom-base.css`, `assets/bloom-collection.css`, `assets/bloom-components.css`,
   `assets/bloom-delivery-date.js`, `assets/bloom-header.css`, `assets/bloom-showcase.css`,
   `assets/icon-bloom-calendar.svg`, `sections/bloom-category-hero.liquid`,
   `sections/bloom-category-showcase.liquid`, `sections/bloom-collection-main.liquid`,
   `sections/bloom-featured-products.liquid`, `snippets/bloom-header-search.liquid`,
   `snippets/bloom-logo-lockup.liquid`, `snippets/bloom-nav-badge.liquid`,
   `snippets/bloom-placeholder.liquid`, `templates/collection.dawn.json` (no longer needed since
   `templates/collection.json` is back to stock Dawn).
3. Copied the overlay's `assets/`, `sections/`, `snippets/`, `templates/` folders into the theme
   (via `robocopy /E`, overwriting any same-named files such as `bloom-theme.js`,
   `bloom-icon.liquid`, `bloom-delivery-selector.liquid`, `bloom-product-card.liquid`,
   `bloom-how-it-works.liquid`, `bloom-utility-bar.liquid`, `templates/index.json`).
4. Added the overlay's `bloom-utility-bar` section into `sections/header-group.json` (above
   `announcement-bar`, per the overlay's `INSTALL.md`), seeded with its documented preset messages
   (Wholesale only / Farm-direct quality / Fresher longer / phone / live chat / minimum order).
5. Fixed one `theme check` error: added missing `products.product.in_stock` locale key to
   `locales/en.default.json` (`bloom-product-card.liquid` references it; `sold_out` already existed).
6. `shopify theme check` result: **0 errors, 8 warnings** (same pre-existing Dawn warnings as before
   — main-product.liquid, main-article.liquid, main-search.liquid, main-list-collections.liquid,
   quick-order-product-row.liquid, layout/password.liquid, layout/theme.liquid).

## What the overlay adds (NOT a standalone theme — depends on Dawn's header/footer/cart/search/checkout)
- `assets/bloom-theme.css`, `assets/bloom-theme.js` — brand tokens, buttons, delivery-date
  localStorage sync (`bloom_requested_delivery_date`), qty steppers, product gallery swap,
  variant selector, auto-submit filter/sort forms.
- `sections/bloom-utility-bar.liquid` — coral header-group announcement strip (blocks, left/right).
- `sections/bloom-home-hero.liquid`, `bloom-category-cards.liquid`, `bloom-featured-collection.liquid`,
  `bloom-color-shop.liquid`, `bloom-how-it-works.liquid`, `bloom-trust-strip.liquid` — homepage sections,
  wired into `templates/index.json` (now the overlay's version, replacing Dawn's stock homepage).
- `sections/bloom-collection-hero.liquid`, `bloom-main-collection.liquid` (+ `bloom-trust-strip`) —
  wired into `templates/collection.bloom.json`, an **alternate** collection template (assign per
  collection via Theme template picker; default `collection.json` stays stock Dawn).
- `sections/bloom-main-product.liquid`, `bloom-related-products.liquid` (+ `bloom-trust-strip`) —
  wired into `templates/product.bloom.json`, an alternate product template (assign per product;
  default `product.json` stays stock Dawn/`main-product.liquid`, untouched).
- `snippets/bloom-icon.liquid`, `bloom-delivery-selector.liquid`, `bloom-product-card.liquid` —
  shared partials used by the sections above.

## Known limitations (per overlay's own `INSTALL.md`, carried over as-is)
- Delivery-date picker is localStorage-only; does not filter real inventory. Dispatches
  `bloom:delivery-date-change` for a future custom app.
- Wholesale pricing tiers on `bloom-main-product.liquid` are display-only text blocks — not
  connected to real Shopify quantity pricing/discounts/B2B catalog yet.
- Wishlist buttons on `bloom-product-card.liquid` are visual-only (`data-bloom-wishlist-placeholder`),
  no persisted wishlist logic wired up (unlike the old Phase 1 header wishlist, which was reverted).
- Recommended product metafields (bunch_size, stem_length, flower_color, season, origin, vase_life,
  availability_text, care_instructions, shipping_delivery under the `custom` namespace) are NOT yet
  created in Shopify admin — `bloom-main-product.liquid` and `bloom-product-card.liquid` degrade
  gracefully (hide blank fields) until they exist.

## Not yet done / next steps
1. **Push to an unpublished theme** (e.g. `shopify theme push --unpublished --theme='Bloom Overlay v1'`)
   and have the user review in the Shopify theme preview before any publish decision. Do NOT push to
   the live Horizon theme `#148009582669`.
2. Add the `bloom-utility-bar` section to the live theme via the customizer as an alternative to the
   header-group.json edit above, if the user prefers doing it visually.
3. Configure the homepage in **Customize**: upload a real hero flower image (`bloom-home-hero`),
   pick a real featured collection (`bloom-featured-collection`), add real category card images.
4. Assign `collection.bloom` template to at least one real collection to verify facets/filters render
   against live `collection.filters` data.
5. Assign `product.bloom` template to at least one real product to verify the gallery/variant/qty
   flows against real variants.
6. Create the recommended product metafields in **Settings → Custom data → Products** if the
   Specifications/Care/Shipping tabs on `bloom-main-product.liquid` should show real content.
7. Decide on wishlist strategy — overlay's cards are visual-only; Phase 1 had a working
   localStorage-backed wishlist count in the header. Consider re-adding if wishlist is a priority.
8. Commit and push to GitHub (`git add . && git commit -m "..." && git push`) once verified locally.

## Key technical context (still valid, carried over from Phase 1)
- Predictive search: `snippets/header-search.liquid`, `sections/predictive-search.liquid`,
  `assets/predictive-search.js`, `assets/search-form.js` — untouched, driven by
  `settings.predictive_search_enabled` — DO NOT touch, it works.
- Product card (stock Dawn): `snippets/card-product.liquid` — untouched, still used by default
  `collection.json`/`main-collection-product-grid.liquid`/`related-products.liquid`.
- Product template (stock): `templates/product.json` → `sections/main-product.liquid` — untouched.
- Cart/product-form: `snippets/buy-buttons.liquid`, `assets/product-form.js`, `assets/cart.js`,
  `assets/constants.js`, `assets/pubsub.js` — untouched, all real Shopify routes/forms.
- Color scheme system: Dawn's `settings.color_schemes` + `.color-scheme-N`/`.gradient` classes,
  resolved in `layout/theme.liquid`. The overlay's `bloom-theme.css` uses its own fixed
  `--bloom-*` tokens rather than reading Dawn's color-scheme CSS vars — a deliberate simplification
  of the overlay package, not a bug to "fix" unless the user asks for scheme integration.
- `.theme-check.yml` disables `MatchingTranslations` and `TemplateLength` rules.
- Shopify CLI theme check command that works reliably on Windows/PowerShell:
  ```
  shopify theme check --output json 2>$null | Out-File -FilePath tc.json -Encoding utf8
  $j = Get-Content tc.json -Raw | ConvertFrom-Json
  foreach ($f in $j) { "$($f.path) errors=$($f.errorCount) warnings=$($f.warningCount)" }
  ```
- `shopify theme push --unpublished --theme='Name'` creates a new unpublished theme; publishing
  is done manually in the Shopify admin UI, not via CLI.
