# Nexstack home, Solutions, About + Products pages (`app/pages/index.vue`, `app/pages/solutions/index.vue`, `app/pages/about.vue`, `app/pages/products/index.vue` + `app/components/nexstack/**`)

This is a self-contained redesign of the public home, Solutions, About and
All Products pages only. All four bypass the shared marketing layout
entirely (`definePageMeta({ layout: false })`) and render their own
navbar/footer, so none of them touch the rest of the site's existing
shadcn-vue/dark design system. `NxNavbar`/`NxFooter` are shared between all
four (and any future redesigned page) — see "Shared Navbar/Footer" below.

Everything here is namespaced `Nx*` (components) / `nx-*` (CSS classes) to
avoid colliding with the site's existing flat, un-prefixed component names
(Nuxt's `pathPrefix: false` means a plain `CtaSection.vue` here would collide
with `components/sections/CtaSection.vue`).

Design tokens (cream/ink/orange/etc.) live as CSS custom properties scoped
under `.nx-page` in `app/assets/css/nexstack.css` — not Tailwind's
`@theme`, so they can never leak into or override the site's real tokens in
`tailwind.css`. The file is loaded globally via `nuxt.config.ts`'s `css`
array purely for simplicity (like the existing Tailwind/mdi stylesheets);
every rule inside it is scoped to `.nx-page`, so it's inert on every other
route.

Content for this page is hardcoded in each component, not CMS-driven — a
deliberate choice since the brief's copy is fully static and the home page
previously only used the CMS for its hero/products-teaser/testimonials
sections, which this redesign replaces outright.

## Adding a fourth product row to the "Our products" section

1. Open `NxProductsIndex.vue`.
2. Add a new `<NxProductRow>` inside `.nx-products-index__rows`, with:
   - `number` — the next two-digit index (e.g. `"04"`)
   - `name` — the product's display name
   - `description` — one sentence
   - `href` — its product page route (or an in-page anchor like `#menu` if
     it doesn't have a real page yet)
   - optionally `reverse` to flip the text/preview sides (rows alternate by
     convention, but it's not enforced)
3. Fill the `#preview` slot with whatever best represents the product —
   reuse `NxBrowserFrame` (desktop-style UI) or `NxPhoneFrame` (mobile-style
   UI), or build a small bespoke mockup the way the calendar strip (Photo
   Studio row) does. Keep it to the cream/ink/orange palette — no new colors.
4. If the product also gets its own full showcase section (like Smart
   Store/Menu/Photo Studio), copy one of `NxStoreShowcase.vue` /
   `NxMenuShowcase.vue` / `NxStudioShowcase.vue` as a starting point, give it
   a unique `id` for anchor-linking, and add it to `pages/index.vue`.
5. If the product has a real page in this site, also add it to the navbar's
   Products dropdown (`NxNavbar.vue`) and the footer's Products column
   (`NxFooter.vue`).

## Shared Navbar/Footer

`NxNavbar` takes `ctaLabel`/`ctaHref` props (default `"Get started"` /
`"/get-started"`) so each page can repoint the right-hand button — the
Solutions page passes `cta-label="Start a project" cta-href="#inquiry"`.
It also highlights whichever center link matches the current route via
`useRoute()` (currently only "Solutions" has a matching route) — a 2px
orange underline on desktop, orange text on the mobile panel. Add the same
pattern (a route-matching `isActive()` check) for any new top-level page.

## Adding a new service to the Solutions page

1. Add an entry to `app/config/services.ts` (`services` array) — pick the
   next `number`, a unique `id` (doubles as the anchor id and the footer's
   Services-column target), a `category` (short mono tag), `tileSpan`
   (`7`/`5`, keep the 7/5 → 5/7 → 7/5 row alternation going), and a
   `layout` (`'left'`/`'right'`/`'stacked'`).
2. Build a bespoke `#preview` mockup component (see `NxWebPreview.vue` /
   `NxSoftwarePreview.vue` / etc. for the pattern — reuse `NxBrowserFrame`,
   `NxPhoneFrame` or `NxTerminalFrame` as the outer chrome). Previews should
   not look alike; label mockup data `[BRACKET]`/`example data`, never real
   figures.
3. Add a matching case to `app/components/nexstack/NxServiceIllustration.vue`
   (`kind` prop) for the overview tile's line-art icon.
4. Register the preview component in `pages/solutions/index.vue`'s
   `previewComponents` map (keyed by the service's `id`) — it must be a
   real import, not `resolveComponent()`, since these are only ever
   referenced via dynamic `<component :is>` and Nuxt's auto-import can't
   see that usage at compile time.
5. `NxServicesOverview.vue` and the `<NxServiceDetail>` loop in
   `pages/solutions/index.vue` both iterate `services` automatically — no
   further wiring needed there.

## Adding a new product (All Products page)

1. Add an entry to `app/config/products.ts`'s `products` array — `number`
   (next two-digit index), `categories` (an array — a product can belong to
   more than one), `status`, `features`, and `href`. This alone makes it
   show up in the navbar's Products dropdown and the `/products` directory
   list/search/filters — nothing else to wire up for those two.
2. It will **not** automatically get a featured showcase — `NxFeaturedProducts.vue`
   places `NxFeaturedLarge`/`NxFeaturedTile`/`NxFutureRow` by hand per
   product, deliberately, so each tile can look meaningfully different (see
   "Products page specifically" below for why). Decide whether it deserves
   `NxFeaturedLarge` (full-width editorial) or an `NxFeaturedTile` (pick
   `span: 5` or `7` so the 12-column grid still totals 12 per row), build a
   small bespoke `#preview` mockup for it reusing `NxBrowserFrame` /
   `NxPhoneFrame` / `NxTabletFrame`, and add it alongside the existing ones.
3. Add a matching icon case to `NxProductIcon.vue` (its `id` prop) — used by
   both the navbar dropdown and the directory rows.
4. If it's a real, available product, point `href` at its real product page
   (`/products/<slug>`); if it doesn't have one yet, point it at a relevant
   on-page anchor instead (see how `menu` points at `/#menu`) rather than a
   dead link.

## Grid items and `min-width: 0`

Any two-column layout here (`NxServiceDetail`, `NxProjectRow`) wraps its
columns in CSS Grid. Grid items default to `min-width: auto`, which refuses
to shrink below a descendant's intrinsic content width — if a mockup sets
its own `min-width` (e.g. `NxSoftwarePreview`'s 640px sidebar+main layout)
or has a wide `<svg>`/`<pre>`, that can silently force the whole grid track
wider than the viewport instead of just scrolling inside `.nx-scroll-x`.
Both components set `min-width: 0` on their grid-item wrapper classes to
prevent this — keep that when adding new wide mockups, and verify at 390px
with no horizontal scroll (not just "does it look okay at 1440").

## Known deviations from the original brief

- **Stack**: built in Vue 3/Nuxt 4 SFCs with hand-rolled scoped CSS, not
  Next.js/TypeScript/Tailwind utility classes/Framer Motion — this repo is
  Nuxt, not Next.js. Design tokens, motion rules, radii and spacing all
  match the brief; the authoring mechanism (CSS custom properties + plain
  CSS in each component, matching this codebase's existing convention in
  `layouts/default.vue`) differs from "Tailwind config + utility classes."
- Tokens live in `app/assets/css/nexstack.css`, not `tailwind.config` — this
  repo's Tailwind v4 is CSS-first (no `tailwind.config.js` exists anywhere
  in it).
- Product names follow the brief exactly (Smart Store, Menu, Photo Studio).
  This site's two real products are `nexstack-pos` and `studio-management`;
  Smart Store/Photo Studio link to those real product pages, Menu has no
  product page yet and its links point to the `#menu` section on this page.
- No i18n: the rest of the site is bilingual (English/Khmer via
  `@nuxtjs/i18n`), but this page's copy is hardcoded English only, matching
  the brief's copy verbatim — it isn't wired into the `locales/*.json`
  translation files.
- Footer social links point to `#` — no real Nexstack social accounts were
  provided.

### Solutions page specifically

- **Replaces the previous page entirely.** `/solutions` was previously a
  CMS-driven hub listing business-type "solutions" (Retail, Restaurants,
  Studios) backed by `stores/solutionsStore.ts` / `services/cms/solutions.ts`
  and the Laravel `solutions` table. That backend/CMS content still exists
  and is still editable from `/admin/solutions` — it's just no longer
  rendered anywhere, since this page is a different concept entirely
  (Nexstack as an agency/services studio, not "which product fits your
  business"). The footer's old "Solutions" column (Retail/Restaurants/
  Studios, all pointing at the same URL) was replaced with a "Services"
  column linking to the six new anchor sections instead.
- **Deliverables named `BrowserFrame`/`PhoneFrame` reuse the home page's
  `NxBrowserFrame`/`NxPhoneFrame`** rather than being rebuilt — only
  `NxTerminalFrame` is new.
- `ServiceDetail` (brief) → `NxServiceDetail.vue`, generic chrome (label,
  H2, paragraph, lettered a–e list, hover-lift) with a `#preview` slot; the
  six bespoke previews are separate components (`NxWebPreview.vue`, etc.)
  rather than one large switch inside `ServiceDetail` itself.
- **Pricing, timelines, ownership/support terms, and the real contact
  email are all `[CONFIRM]`/`[BRACKET]` placeholders** (process tabs' "Typical
  time", 3 of 6 FAQ answers, the inquiry section's "Prefer email" line) —
  per the brief's content rules, none of these were invented.
- **The inquiry form has no real backend endpoint.** `NxInquiryForm.vue`
  validates client-side and shows a success state on submit; the `onSubmit()`
  TODO marks exactly where a real POST would go once one exists.
- No i18n here either, same rationale as the home page.

### About page specifically

- **Replaces the previous page entirely.** `/about` was previously a much
  larger CMS-driven page (hero, "My Story", a live products grid, an
  "Approach" card row, an audience section, a personal profile with avatar
  and social links, a CTA) backed by `site_content_blocks`'s `about` key.
  That CMS content still exists and is still editable from the admin panel
  — it's just no longer rendered, since this brief asked for something far
  smaller and more personal. Deliberately reuses `NxPrincipleRow` ("What I
  do") and `NxTimeline` ("My approach") from the home page rather than
  building new row/step components, since the brief explicitly asked to
  avoid "unnecessary decorative cards" and this is exactly their existing
  minimal, divider-row/line-timeline look.
- **"Get in touch" links to the existing real `/contact` page** (a working
  name/email/message form, see that page's own code) rather than the
  Solutions page's agency-styled inquiry form — more fitting for an
  independent-freelancer framing, and reuses something real instead of
  adding a second contact mechanism.
- **Positioning conflict worth flagging**: this brief frames Nexstack as
  "an independent freelance brand, NOT a large software company, agency, or
  corporate technology organization." The home page and Solutions page
  (built earlier in this same session) both frame it as "a multi-product
  technology brand" / "a digital agency and development studio," and the
  shared `NxFooter`/`NxNavbar` copy ("A multi-product technology brand...",
  the Products dropdown, the Services footer column) reflects that framing
  too. All three pages were left exactly as briefed rather than silently
  reconciling this — but the site's overall narrative is inconsistent
  across pages right now and that's a real content decision for a human to
  make, not something to guess at.

### Products (All Products) page specifically

This page was built twice in the same session — a first pass, then a much
more detailed brief that superseded it. The notes below describe the
**current, rebuilt** version. The original `NxProductsCatalog.vue` /
`NxProductCard.vue` / per-product `Nx*CardPreview.vue` files from the first
pass were deleted outright rather than left as dead code.

- **Replaces the previous CMS-driven page entirely**, same as before —
  `/products` (the index/hub) was a grid backed by `stores/products.ts` /
  `services/cms/products.ts` and the Laravel `products` table, still there
  and still editable from `/admin/products`, just not rendered here.
  **`pages/products/[slug].vue` (individual product detail pages) is
  untouched.**
- **Single source of truth: `app/config/products.ts`.** Each `Product` now
  has a `categories` *array* (Smart Store is both Business Management and
  Restaurant & Retail; Photo Studio is Creative & Studio and Business
  Management) and a `status` of `'available' | 'early-access' |
  'coming-soon'`. The navbar's Products dropdown (`NxNavbar.vue`), the
  directory, and the featured section all read from this one file — adding
  a product to the array alone makes it show up in the nav dropdown and the
  directory immediately; it does **not** automatically get a featured
  tile/showcase (see below).
- **Filtering lives in `useProductFilter()`** (`app/composables/`, Nuxt
  auto-imports this directory), not inside a component — `category`,
  `availability`, `search`, `sort` refs plus a derived `rows` computed of
  `{ product, visible, order }` for every product, always, in the original
  array order. **Rows are never removed from the DOM** — `NxDirectoryRow`
  renders every product and collapses non-matching ones via
  `max-height/opacity/padding` transitions (550ms) driven by a `.is-hidden`
  class, with `:inert="!visible"` so a collapsed row's "Explore" link can't
  take keyboard focus. Sort is applied via CSS `order`, not array
  re-ordering, so the collapse transitions don't also have to animate a
  reflow.
- **Featured section is hand-assembled per product, not data-driven** —
  `NxFeaturedProducts.vue` directly places one `NxFeaturedLarge` (Smart
  Store, hardcoded), two `NxFeaturedTile`s (Menu `span=5`, Photo Studio
  `span=7`, in one 12-column ruled grid), and one `NxFutureRow`. This is
  deliberate: the brief requires each tile to look meaningfully different
  (cropped-phone vs. calendar vs. dashed placeholder), which doesn't fit a
  generic data-driven loop. Adding a 5th real product means writing its own
  featured tile/showcase by hand, the same way Smart Store/Menu/Photo
  Studio/Future Products each were.
- **The hero's device composition uses real branded mockups**, not generic
  placeholders — the desktop frame is literally the same Smart Store
  sidebar+KPIs+`NxSalesChart` markup as `NxFeaturedLarge`'s preview (just
  reused inline, not extracted into a shared component, since each needs
  slightly different sizing), the tablet is a condensed Photo Studio week
  calendar, and the phone is a Menu screen.
- **The `min-width: 0` grid/flex trap (see note above) showed up three
  separate times** in this rebuild — the hero's mobile device stack (a flex
  column), `NxFeaturedTile` (a grid item in the 12-col featured grid), and
  defensively added to `NxFeaturedLarge`'s two columns and `NxFutureRow`
  too. Each was caught by actually measuring `document.documentElement
  .scrollWidth` at 390px in a real headless-Chrome pass, not by eyeballing
  a screenshot — a naive "does any element's rect exceed the viewport"
  check produces false positives for anything correctly scrolling inside
  its own `.nx-scroll-x` container, so when chasing this bug, isolate the
  real offender by toggling `display: none` on sections/children and
  re-checking `scrollWidth`, not by scanning every element's bounding rect.
- **Footer columns deviation**: this brief's footer section lists
  "Products, Solutions, Resources, Company" columns, but the actual shared
  `NxFooter.vue` (reused as-is, per "reuse the Navbar and Footer from the
  home page") has "Services, Products, Company, Resources" — its real
  content, built for the home/Solutions/About pages. Not changed for this
  page specifically, since the footer is shared across every redesigned
  page and this brief's column list wasn't treated as a mandate to diverge
  per-page.
- `NxNavbar.vue`'s Products dropdown is now generated from
  `config/products.ts` (filtering out the `'future'` placeholder) instead
  of being hardcoded — fixed a latent bug in the process: the Menu link was
  a bare `#menu` anchor, which only resolves correctly on the home page;
  it's now `/#menu` everywhere (also fixed in `NxFooter.vue`'s Products
  column).
