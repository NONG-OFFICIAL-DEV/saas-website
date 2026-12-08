# Nexstack home, Solutions, About, Products, Contact + Resources pages (`app/pages/index.vue`, `app/pages/solutions/index.vue`, `app/pages/about.vue`, `app/pages/products/index.vue`, `app/pages/contact.vue`, `app/pages/resources/**` + `app/components/nexstack/**`)

This is a self-contained redesign of the public home, Solutions, About, All
Products, Contact and Resources pages only. All six bypass the shared
marketing layout entirely (`definePageMeta({ layout: false })`) and render
their own navbar/footer, so none of them touch the rest of the site's
existing shadcn-vue/dark design system. `NxNavbar`/`NxFooter` are shared
between all six (and any future redesigned page) — see "Shared
Navbar/Footer" below. Contact and Resources are the two with real
server-side logic — see "Contact page specifically" / "Resources page
specifically" below.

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

## Post-launch visual fixes (home page)

A round of screenshot-driven bug reports after the initial build changed a
few home-page components from their original spec:

- **`NxHero.vue`'s floating cards** now carry a product-identifying mono
  label (`"Smart Store · Order 1042"`, `"Menu · Coffee"`,
  `"Photo Studio · Saturday"`) above each card's content — the original
  build omitted these, making the three floating cards look generic rather
  than tied to a specific product. Card 1 and 3 were widened (200px → 240px/
  220px) since the longer labels wrapped to two lines at the original width;
  some two-line wraps remain at certain viewport widths but nothing
  overflows or gets cut off, and `scrollWidth` was re-verified at both 1440
  and 390px with no horizontal scroll introduced.
- **`NxWhySection.vue` rebuilt from a single column to a 2-column layout**
  (`0.85fr 1.1fr` grid: mono label + heading on the left, the
  `NxPrincipleRow` list on the right, wrapped in its own `border-top`/
  `border-bottom` frame) — a genuine layout change request, not a bug fix,
  confirmed with the user after an initial false start where this looked
  like it might be a cross-project mix-up.
- **`NxFeatureList.vue`'s `--row` variant restyled**: title is now
  mono/orange/uppercase/left-aligned (was bold/ink/centered) and gained a
  `description` line under each title — used by `NxStoreShowcase.vue`'s
  Checkout/Inventory/Orders/Reports row, which also had its own boxed
  (`border` + `border-radius`) feature-list wrapper simplified to a plain
  `border-top` to match.
- **`NxStudioShowcase.vue`'s `.nx-studio__frame`** picked up the same
  `min-width: 0` grid-item fix documented above (its schedule table's own
  `min-width: 480px` was forcing the outer 2-column grid wider than the
  viewport at 390px) — same bug class as the Products page, just found
  later during this round of fixes.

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
- **Design-audit pass (later in the project)**: this page was rebuilt once
  against a stricter, more editorial design spec (bigger clamp-based
  headings, mono-orange eyebrows instead of the site's default mute-colored
  ones, a two-column intro with a portrait-placeholder/fact-row panel, a
  four-part hover row for "What I do," a dot-at-line-start timeline for "My
  approach," and a two-column CTA) — see each component
  (`NxAboutHero`/`NxAboutServices`/`NxAboutApproach`/`NxTimeline`/`NxAboutCta`)
  for the current markup. `.nx-mono--accent` (orange eyebrow) was added as
  an opt-in utility in `nexstack.css` rather than changing `.nx-mono`'s
  default color, since Home/Solutions/Products intentionally keep their
  mute-colored eyebrows. **The navbar's active-link underline from that
  spec was deliberately NOT added** — the user explicitly asked earlier in
  this project for just a color change on the active nav item, no
  underline; that standing decision was kept over the spec's literal text.
  **The shared `NxFooter` was left untouched** even though this spec
  describes different columns/social links/bottom-bar copy for it — same
  rationale as the Products/Contact pages above, it's one shared component
  across every redesigned page and this brief's footer section wasn't
  treated as a mandate to diverge per-page.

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

### Contact page specifically

This is the only page in this set with real server-side logic, not just
hardcoded marketing copy.

**Setting up email delivery** — the form validates and submits end-to-end
without any configuration, but `server/api/contact.post.ts` will not claim
a message was sent until these are set (see `.env.example`):

```
NUXT_CONTACT_TO_EMAIL=you@example.com   # where inquiries land
NUXT_SMTP_HOST=smtp.yourprovider.com
NUXT_SMTP_PORT=587
NUXT_SMTP_USER=...
NUXT_SMTP_PASS=...
NUXT_SMTP_FROM="Nexstack <noreply@yourdomain.com>"
```

Any standard SMTP provider works — your own mailbox, Resend's SMTP
endpoint, Mailgun, SES, etc. — this isn't tied to one vendor, just
Nodemailer talking SMTP. Until these are set, submitting a fully valid form
correctly shows the "Something went wrong" error state (never a fake
success) — this is intentional, not a bug; see the brief's "never claim a
message was sent unless the server confirmed it."

- **Shared Zod schema lives in `shared/utils/contactSchema.ts`** (project
  root, sibling to `app/` and `server/` — Nuxt 4's `shared/` directory
  auto-imports into both). `server/api/contact.post.ts` explicitly imports
  from `#shared/utils/contactSchema` rather than relying on auto-import,
  since that's less commonly used in server routes and explicit felt more
  reliable than trusting the scan.
- **`normalizeContactInput()` exists because of a real bug caught while
  testing the route directly**: Zod's own "expected string, received
  undefined" message wins over a field's custom `.min()` message whenever
  that field is missing from the body entirely (not just empty) — every
  field the server reads is coerced to `''` first so a missing field hits
  our own message instead. Caught by literally `curl`-ing the endpoint with
  `{}`, not by reading the code.
- **The honeypot (`website` field) has no Zod constraint at all** — an
  earlier version used `.max(0)`, which made a tripped honeypot fail
  schema validation and return a 400 with field errors (leaking that a
  `website` field exists and has a length constraint, and never reaching
  the "respond success, send nothing" logic below it, which was dead code).
  It's validated separately, after the schema passes: `if (values.website)
  return { success: true }` without sending anything.
- **The rate limiter is in-memory** (a `Map` keyed by IP, 5 requests per 10
  minutes) — resets on every server restart and only protects a single
  Nitro instance. Fine for "basic rate limiting" as scoped; swap for a
  shared store (Redis, etc.) if this ever runs behind multiple instances.
- **Added "Contact" as a real navbar link** — it didn't exist before this
  page (`NxNavbar.vue` only had Products/Solutions/Resources/About), and
  the brief needs it to exist for "Contact is the active nav item" to mean
  anything. Purely additive; nothing else changed.
- **Footer reused as-is, same rationale as the Products page above** — this
  brief's footer section describes different columns (Navigate: Home,
  Products, Solutions, About, Contact; Social: Telegram/GitHub/LinkedIn)
  than the real shared `NxFooter.vue`. Not diverged per-page; `NxFooter`
  already links to `/contact` from its Company column.
- **Positioning**: this brief again frames Nexstack as an independent
  freelance developer (first-person copy, "I'd love to hear..."), same as
  the About page — see the standing positioning-conflict note above, which
  now applies to this page too.
- A real testing note: verifying the submit flow with Puppeteer's
  coordinate-based `.click()` produced a false "the form doesn't resubmit"
  result — clicking the submit button a second time (after client-side
  errors clear and the layout shifts up) landed at a stale screen position
  from before the shift. Confirmed with a direct `element.click()` in page
  context that the actual form has no such bug. Worth remembering next time
  a test "fails" right after a validation-driven layout change.

### `NxSelect.vue` — shared custom select, not a page

Unlike everything else in this directory, `NxSelect.vue` +
`app/composables/useSelect.ts` aren't tied to one page — they replace
**every** native `<select>` on the site (there were exactly two: Contact's
"Project type" and the Solutions inquiry form's "What do you need?", both
now using it). If a future page needs a dropdown, reuse this rather than
reaching for a native `<select>` again.

- Implements the WAI-ARIA "select-only combobox" pattern: real DOM focus
  never leaves the trigger `<button>`, even while the listbox is open —
  the active option is purely visual, tracked via `aria-activedescendant`.
  This is why there's no focus-trap/return-focus logic to write: focus
  never actually moves.
- Renders a `<input type="hidden" :name>` so the value still posts with a
  plain form submit, same contract as `NxFormField`'s native inputs.
- Emits the same `@register`/`@blur` events as `NxFormField`, so
  `useInquiryForm`'s focus-first-invalid-field and
  validate-on-blur-after-first-submit behavior works identically whether a
  field is a text input or this component.
- **No true no-JS fallback was built.** The brief asks for one ("with JS
  disabled, render a styled native `<select>`"), but every form on this
  site already depends on JS to submit at all (Vue's reactivity + `$fetch`,
  not a plain HTML form POST) — a no-JS select would still sit inside a
  form that can't be submitted without JS, so it wouldn't make the page
  actually work without JS, just make one field briefly look native before
  nothing happens on submit. Not implemented as not worth the complexity
  for a guarantee the rest of the page doesn't provide either.
- Verified behaviorally (not just by reading the code): mouse open/select,
  keyboard open via Arrow keys (opens on the current selection, not always
  index 0), Home/End, Enter-to-select-and-return-focus-to-trigger,
  Esc-closes-without-changing-the-value, typeahead on a *closed* trigger
  (jumps straight to the match, like a native select), outside-click-closes,
  and the required-field error ("Please choose a project type.") all
  confirmed live in a headless browser, not assumed from the implementation.

### Resources page specifically

`/resources` — a single listing page, guides/blog content for search
traffic, written in first person. **There is no `/resources/[slug]`
article page or per-article URL** — this is a deliberate pivot partway
through the build. The brief (written as a Next.js/MDX spec with a full
article template — table of contents, reading progress, share links,
author box, related posts, RSS, per-article SEO) was built first, then the
project owner decided that was too much for what this needed: a post row
now expands in place (accordion-style) to show its excerpt in full plus a
short plain-text preview snippet, with no navigation anywhere. Everything
exclusively built for the article template (`NxArticleHeader`,
`NxArticleCover`, `NxReadingProgress`, `NxTableOfContents`, `NxShareLinks`,
`NxAuthorBox`, `NxRelatedPosts`, the `[slug].get.ts` API route, the RSS
route, the sitemap source for article slugs) was deleted rather than left
as dead code — if a real per-article page is wanted later, that's a
rebuild, not an unused leftover to resurrect.

**Content model — plain markdown, not `@nuxt/content`.** Posts are
`content/resources/*.md` (frontmatter + body), parsed with `gray-matter` in
`server/utils/resources.ts`'s `getAllResourcePosts()`. `@nuxt/content`
would be the obvious first choice for a Nuxt "MDX" equivalent, but its v3
content layer depends on `better-sqlite3`, a native module — the same
native-module + pnpm + Docker combination already flagged as risky
elsewhere in this project. Discussed with the project owner, who chose the
dependency-light markdown pipeline instead. Since there's no article page
to render a full HTML body for, the body is only ever used to derive
`preview` — the first real paragraph (skipping the seed posts' italic
"sample content" note), stripped of basic markdown syntax and truncated to
~220 characters. `markdown-it` was added for the original full-render
pipeline and removed again once that pipeline was deleted — this page has
no markdown-to-HTML rendering at all now, just frontmatter parsing and a
plain-text excerpt extraction.
- Frontmatter is validated against `shared/utils/resourcesSchema.ts`'s Zod
  schema (same "single source of truth in `shared/`" pattern as
  `contactSchema.ts`). A file that fails validation is skipped with a
  console warning, not a hard crash — one bad post shouldn't take down the
  whole listing. No `accent`/`related` fields — those only ever supported
  the now-deleted article template.
- **`date` accepts both a string and a native `Date`** — YAML parses an
  unquoted `date: 2026-11-20` as a `Date`, not a string, regardless of
  whether a future content author remembers to quote it; the schema
  normalizes either to an ISO string rather than relying on quoting
  discipline.
- **Posts are a Nitro server asset, not read via raw `fs` paths.** See
  `nuxt.config.ts`'s `nitro.serverAssets` — this is what makes
  `content/resources/*.md` actually ship inside the production `.output`
  server bundle (a plain relative fs path would only work in dev, where the
  source tree is still on disk). **The `dir` must be an absolute path** —
  Nitro resolves a relative one against its own `srcDir`, which Nuxt 4 sets
  to `server/`, not the project root; a relative `./content/resources`
  silently resolved to `server/content/resources` (finding nothing) before
  this was caught and fixed.
- **Adding a post**: drop a new `.md` file in `content/resources/`, fill in
  the frontmatter (see any seed file), done — no registration step
  anywhere else. Mark exactly one post `featured: true` for the "Start
  here" slot; if none are, the listing page falls back to the most recent
  post. `slug` is kept in the frontmatter even though nothing routes to it
  — a stable per-post identifier is still useful (the `:key` in `v-for`,
  the expand panel's `aria-controls` id), and keeps the door open for a
  real per-article page later without a content-model change.

**Expand-in-place interaction** (`NxPostRow.vue`, `NxFeaturedPost.vue`):
clicking a row/the featured post's "Read more" toggles a local `expanded`
ref — no route change, no `NuxtLink`. The panel animates open via a
`grid-template-rows: 0fr → 1fr` transition (animates height without
needing to measure pixels), with the inner wrapper's `overflow: hidden`
clipping during the tween; `prefers-reduced-motion` is already covered by
the sitewide blanket rule in `nexstack.css` that forces `transition: none`
on every element, so it snaps instead of animating there. `NxPostRow`'s
outer `<li>` has two independent pieces of state that both affect its own
`max-height` — `visible` (the category/search filter's collapse, inherited
from the Products page's "never unmount rows" pattern) and `expanded` (the
accordion) — the expanded panel's extra height needed its own higher
`max-height` ceiling (`.is-expanded { max-height: 650px }`), since the
filter-collapse mechanism's normal 220px cap would otherwise clip the
expanded content.

**Nav/footer wiring — discussed with the project owner, two decisions:**
- The shared navbar's "Resources" link previously pointed at
  `/documentation` (the existing CMS docs system) — repointed to
  `/resources` per the brief ("Resources is the active nav item"). The
  Documentation feature is untouched and still fully reachable from the
  footer's Resources column.
- The footer's "Resources" column already had a "Blog" entry pointing at
  `/blog` — which turned out to be a real, separate, fully-working
  CMS-driven blog (`pages/blog/**`, admin CRUD at `/admin/blog`), not an
  unused placeholder. Left untouched; added a new "Guides" entry pointing
  at `/resources` instead of repointing it. There are now three similar,
  separate content systems reachable from that one footer column
  (`/help`, `/documentation`, `/blog`, `/resources`) — a real information-
  architecture question for a human to eventually consolidate, not
  something to guess at here.
- `NxNavbar`'s `isActive()` helper was changed from exact path match to
  exact-or-prefix match (`route.path === path || route.path.startsWith(path
  + '/')`) — originally to keep "Resources" highlighted on the (since
  deleted) article pages, kept anyway since it also fixes the same latent
  gap for `/products/<slug>` and "Products".

**Known deviations:**
- **Email signup has no specific provider wired in.** No ESP was given, so
  `server/api/resources/subscribe.post.ts` posts to a generic configurable
  webhook URL (`NUXT_NEWSLETTER_WEBHOOK_URL` — point it at Mailchimp/
  ConvertKit/Buttondown/a Zapier-Make bridge/etc.) instead of hardcoding one
  vendor's SDK. Same "never claim success unless confirmed" rule as the
  Contact form: until that env var is set, the form validates fully but
  honestly reports signups aren't connected yet.
- **No RSS feed, no per-article sitemap entries, no per-article SEO
  (canonical/OG/JSON-LD `BlogPosting`).** All of these existed when there
  was an article template; all were removed along with it, since none of
  them make sense pointing at a URL that no longer resolves. The listing
  page keeps a plain `Blog`-type JSON-LD block (name/description/url only,
  no `blogPost` array) and its own OG/Twitter meta.
- **Reused the existing `NxCategoryTabs.vue`** (built for the Products
  page's directory filter) instead of adding a near-duplicate component —
  it already took a `tabs`/`count()`/`modelValue` shape generic enough to
  reuse here. First attempt at this page overwrote that file with a
  resources-specific version (breaking the Products page's filter);
  caught via `git diff` before it shipped, reverted, and the Resources page
  adapted to the existing component's prop shape instead.

**A real bug caught after initial sign-off**: the "All posts" filter's
category-tab/search sync to the URL (`?category=guides&q=pos`, for a
linkable filtered view) originally went through `router.replace()`. That's
a real Vue Router navigation, and this site's global `scrollBehavior`
(`app/router.options.ts`) resets scroll to top on any navigation that
isn't a hash link or browser back/forward — so every filter click silently
jumped the page back to the top, even though the user never left the "All
posts" section. Fixed by writing the URL via `history.replaceState`
directly in `useResourceFilters.ts`, which updates the address bar (still
linkable/bookmarkable) without going through Vue Router or its scroll
behavior at all.

Verified via a headless pass at 1440/1024/768/390px (no horizontal scroll
at any width), plus direct DOM interaction (not Puppeteer's coordinate
click, which is flaky on this project — see the About/Contact sections
above): category filtering, search filtering, the empty state + reset
button, deep-linking a filtered URL directly, the scroll-position fix
above, the expand/collapse interaction on both the featured post and a
regular row (confirmed no URL change, correct `aria-expanded` toggling),
and that `/resources/<any-slug>` now correctly 404s.

### Home page mockup animations (second pass)

A later round asked for richer motion across most of the home page's
mockup sections (previously mostly static or a single plain fade-up).
Everything below triggers via an `IntersectionObserver` in each
component's own script (not the sitewide `.nx-reveal`/`animation-timeline:
view()` utility — these need either a specific scroll-scrubbed progress or
one-time JS-driven sequencing that a pure-CSS trigger can't express), runs
once, and is covered by the existing sitewide
`prefers-reduced-motion: reduce` blanket rule in `nexstack.css` (no local
override needed in any of these).

- **`NxCountUp.vue`** (new, shared) — ease-out count-up for any `$`/plain
  number, `font-variant-numeric: tabular-nums` so digit width doesn't
  jitter mid-count, 40% IntersectionObserver threshold, runs once. Used by
  both `NxStoreShowcase`'s and `NxProductsIndex`'s KPI rows.
- **`NxSalesChart.vue`** — bars grow from the baseline (`transform-box:
  fill-box; transform-origin: bottom; scaleY`) in sequence; the peak
  (terracotta) bar's reveal order is computed separately from its visual
  x-position so it always lands **last** regardless of which day it falls
  on, not just because it happens to sit near the end of the array. A
  value label fades in just before each bar finishes growing.
- **`NxStoreShowcase.vue`** — low-stock bars start filling only after a
  fixed delay sized to safely outlast the chart's own longest
  sequence+label fade (~1.4s) — not a real cross-component signal, just
  timed to look sequential for a decorative mockup. Order rows slide in
  from the left with a stagger; each status badge pops with a
  `cubic-bezier(0.34, 1.56, 0.64, 1)` overshoot curve, offset to land
  partway through its own row's slide rather than strictly after.
- **`NxProductsIndex.vue`**'s QR code — a scan-line sweeps down
  (`translateY` + opacity), a full-cover flash pulses right as it reaches
  the bottom (the "lock"), then both sit fully at rest for about 2 of the
  cycle's 5 seconds before the next sweep — a single keyframe timeline per
  element, same duration on both so they stay in sync, deliberately not a
  seamless loop.
- **`NxStudioShowcase.vue`** — booked/"new" slots pop in with the same
  overshoot curve as the order badges, staggered in reading order (only
  real bookings animate; a free slot is just an empty outline, always
  there). The "new" slot gets a looping ring-pulse (`::after`, expanding
  + fading box outline) with real rest time between pulses, not a
  continuous glow.
- **`NxTimeline.vue`** (shared by this page's "Three steps" section and
  the About page's "Understand. Build. Deliver.") — rebuilt from
  per-segment independent `view()` reveals into one continuous,
  **scroll-scrubbed** sequence: the `<ol>` gets a named
  `view-timeline-name`, and every dot/line/content below references that
  *same* name via `animation-timeline` with its own `animation-range` (a
  plain percentage pair, not `view()`'s `entry`/`cover` keywords — that
  syntax is specific to the anonymous function and doesn't apply to a
  named timeline). Ranges are computed from each step's position so a
  line segment's draw-range ends exactly where the next dot's pop-range
  begins — confirmed via direct scroll-position sampling that line
  progress tracks scroll continuously (not a one-shot trigger) and each
  dot's opacity flips right as its line arrives, not independently.
  **A real bug caught after initial sign-off**: step centers were
  originally spread evenly across the container's *entire* 0-100%
  scroll-through range (`START_PAD`/`END_PAD` only trimming a few % off
  each end) — for 3 steps that put the last step's reveal window at
  ~88-94%. After step 2 settled, there was a long stretch of normal
  scrolling (the back half of the range) where nothing visibly changed
  except a thin, easy-to-miss line slowly growing — read as "finished
  after two steps," not "still going," exactly what got reported. Fixed
  by compressing the whole sequence into a `SPREAD` of the range (55%)
  instead of the full width, so step 3 finishes with a comfortable
  settled tail still left on screen rather than right before the section
  ends. Verified via the same scroll-position sampling technique, both
  that step 3 now completes much sooner and that it still reaches and
  *holds* full opacity once scrolled past, rather than reverting.
- **`NxFinalCta.vue`**'s orbit — switched `linear` to `ease-in-out` (the
  dot visibly speeds up through the middle of each lap, slows into the
  turn) and replaced the single trailing echo dot with three, at
  increasing phase-delay and decreasing size/opacity, reading as one
  fading comet trail.
- **`NxNavbar.vue`** — three additions, all behind a single scroll
  listener (`passive: true`): (1) `.is-scrolled` adds a blurred,
  translucent backdrop once `scrollY > 20` — transparent-at-rest was
  considered but rejected, since this navbar is `position: sticky` in
  normal document flow (not an overlay from `y=0`), so there's nothing
  behind it to show through until a user has already scrolled, at which
  point it's opaque again almost immediately anyway; doing a true overlay
  effect would mean restructuring every page's top spacing, not worth the
  risk for this ask. (2) `.is-hidden` (`translateY(-100%)`) on scroll-down
  past 120px, cleared on any scroll-up, and never engaged while the mobile
  panel is open. (3) Each nav link's `::after` underline uses a
  `transform-origin` flip between `:hover` (origin `left`, draws in) and
  rest (origin `right`, retracts toward the right on leave) — not two
  separate animations, one transition whose pivot point changes depending
  on which state is active. Confirmed via computed-style sampling through
  a real scroll sequence (scaleX before/after hover, `is-scrolled`/
  `is-hidden` class and `transform`/`backdrop-filter` values at each
  step), not just visually.

**A real bug caught after this round, not during it**: the Products
dropdown closed the instant you tried to move the mouse from "Products"
down into the item list. `.nx-nav-dropdown__panel` opened on
`.nx-nav-dropdown:hover`, but sat at `top: calc(100% + 10px)` — a 10px gap
between the trigger and the card that belonged to neither element's hover
footprint. Any mouse path through that gap (which a straight-down movement
always crosses) left `:hover` entirely for a frame, closing the panel
before the cursor reached it. Fixed by moving the panel's own hit-box
flush against the trigger (`top: 100%`, no gap) and pushing the 10px of
visual spacing *inside* it as `padding-top`, with the actual visible card
(background/border/shadow) moved to a new `.nx-nav-dropdown__panel-inner`
child — same look, but the hoverable area is now continuous from button to
list. Verified with Puppeteer's real stepped `mouse.move()` (not a direct
DOM hover-class toggle) tracing the exact path through where the old gap
was, confirming the panel stays open, `pointer-events` stays `auto`, and an
item's link is actually reachable/clickable afterward.
