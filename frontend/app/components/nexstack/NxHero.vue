<template>
  <section class="nx-hero">
    <div class="nx-container nx-hero__grid">
      <div class="nx-hero__left">
        <p class="nx-mono nx-mono--accent nx-hero__eyebrow nx-hero-anim" style="animation-delay: 0ms">
          {{ hero.badge_text }}
        </p>
        <h1 class="nx-hero__title">
          <span class="nx-hero__line nx-hero-anim" style="animation-delay: 120ms"
            >{{ hero.headline_prefix }} <span class="nx-hero__accent">{{ hero.headline_accent }}</span></span
          >
          <span class="nx-hero__line nx-hero-anim" style="animation-delay: 240ms"
            >{{ hero.subheadline_prefix }} <span class="nx-hero__accent">{{ hero.subheadline_accent }}</span></span
          >
        </h1>
        <p class="nx-hero__lead nx-hero-anim" style="animation-delay: 360ms">
          {{ hero.description }}
        </p>
        <div class="nx-hero__actions nx-hero-anim" style="animation-delay: 480ms">
          <a href="#products" class="nx-btn nx-btn--primary">{{ hero.cta_primary_label }} <NxArrowIcon /></a>
          <a :href="localePath(hero.cta_secondary_url || '/about')" class="nx-btn nx-btn--outline">{{
            hero.cta_secondary_label
          }}</a>
        </div>
      </div>

      <div class="nx-hero__visual" aria-hidden="true" :style="{ '--stage-h': stageH + 'px' }">
        <div ref="stageEl" class="nx-hero__stage">
          <svg
            class="nx-hero__grid-svg"
            :viewBox="`0 0 ${STAGE_W} ${stageH}`"
            preserveAspectRatio="none"
          >
            <line
              v-for="x in gridXLines"
              :key="`gx${x}`"
              :x1="x"
              y1="0"
              :x2="x"
              :y2="stageH"
              stroke="rgba(23,23,23,.1)"
            />
            <line
              v-for="y in gridYLines"
              :key="`gy${y}`"
              x1="0"
              :y1="y"
              :x2="STAGE_W"
              :y2="y"
              stroke="rgba(23,23,23,.1)"
            />
          </svg>

          <svg
            class="nx-hero__path-svg"
            :viewBox="`0 0 ${STAGE_W} ${stageH}`"
            preserveAspectRatio="none"
          >
            <path
              :d="pathD"
              fill="none"
              stroke="var(--nx-orange)"
              stroke-width="1.6"
              stroke-dasharray="4 6"
              stroke-linecap="round"
            />
            <circle class="nx-hero__visual-dot" r="4" :style="dotStyle" />
          </svg>

          <NxFloatingFragment ref="cardMenuEl" class="nx-hero__card nx-hero__card--1">
            <div class="nx-hero__card-head">
              <p class="nx-mono nx-hero__card-label">{{ t('home.hero.card_menu_label') }}</p>
              <span class="nx-hero__chip-stack nx-hero__chip-stack--1">
                <span class="nx-hero__chip-state nx-hero__chip-state--a">{{ t('home.hero.chip_menu_a') }}</span>
                <span class="nx-hero__chip-state nx-hero__chip-state--b">{{ t('home.hero.chip_menu_b') }}</span>
              </span>
            </div>
            <div class="nx-hero__menu-row">
              <span class="nx-hero__menu-thumb" />
              <span class="nx-hero__menu-copy">
                <span class="nx-hero__menu-name">{{ t('home.hero.menu_item_name') }}</span>
                <span class="nx-hero__menu-price">$3.50</span>
              </span>
              <span class="nx-hero__menu-add">+</span>
            </div>
          </NxFloatingFragment>

          <NxFloatingFragment ref="cardStoreEl" class="nx-hero__card nx-hero__card--2">
            <div class="nx-hero__card-head">
              <p class="nx-mono nx-hero__card-label">{{ t('home.hero.card_store_label') }}</p>
              <span class="nx-hero__chip-stack nx-hero__chip-stack--2">
                <span class="nx-hero__chip-state nx-hero__chip-state--a">{{ t('home.hero.chip_store_a') }}</span>
                <span class="nx-hero__chip-state nx-hero__chip-state--b">{{ t('home.hero.chip_store_b') }}</span>
              </span>
            </div>
            <p class="nx-hero__card-meta">{{ t('home.hero.store_meta') }}</p>
            <p class="nx-hero__card-price">$18.50</p>
            <div class="nx-hero__progress"><span /></div>
          </NxFloatingFragment>

          <NxFloatingFragment ref="cardStudioEl" class="nx-hero__card nx-hero__card--3">
            <div class="nx-hero__booking">
              <div class="nx-hero__card-head">
                <p class="nx-mono nx-hero__card-label">{{ t('home.hero.card_studio_label') }}</p>
                <span class="nx-hero__chip-stack nx-hero__chip-stack--3">
                  <span class="nx-hero__chip-state nx-hero__chip-state--a">{{ t('home.hero.chip_studio_a') }}</span>
                  <span class="nx-hero__chip-state nx-hero__chip-state--b">{{ t('home.hero.chip_studio_b') }}</span>
                </span>
              </div>
              <p class="nx-hero__booking-title">{{ t('home.hero.studio_title') }}</p>
              <p class="nx-mono nx-hero__booking-meta">{{ t('home.hero.studio_meta') }}</p>
            </div>
          </NxFloatingFragment>
        </div>
      </div>
    </div>

    <div class="nx-container">
      <p class="nx-mono nx-hero__strip">
        Smart Store · Menu · Photo Studio · <span class="nx-hero__strip-accent">{{ t('home.hero.strip_accent') }}</span>
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
  import type { ComponentPublicInstance } from 'vue'

  const { t } = useI18n()
  const localePath = useLocalePath()

  // No `watch: [locale]` here — switching language is always a hard
  // navigation (see useLanguageSwitcher.ts), which gets a fresh SSR
  // response (and a fresh Pinia store) in the new locale on its own. The
  // store's own fetchHero() only ever fetches once per store instance
  // (see stores/siteContent.ts), which is exactly right for that reason.
  const siteContent = useSiteContentStore()
  await useAsyncData('home-hero-content', () => siteContent.fetchHero())
  const hero = computed(() => siteContent.hero)

  // Fixed design-time size of the diagram — cards are pixel-widths within
  // it, not percentages, so overlap can be reasoned about directly instead
  // of guessed. Height is a sensible default; measure() below corrects it
  // to the real rendered content height once mounted.
  const STAGE_W = 440
  const DEFAULT_STAGE_H = 540

  const stageEl = ref<HTMLElement | null>(null)
  const cardMenuEl = ref<ComponentPublicInstance | null>(null)
  const cardStoreEl = ref<ComponentPublicInstance | null>(null)
  const cardStudioEl = ref<ComponentPublicInstance | null>(null)

  const stageH = ref(DEFAULT_STAGE_H)
  // Placeholder path (roughly matches the default layout) used until the
  // first real measurement lands — avoids an empty/disconnected path
  // flashing on first paint.
  const pathD = ref(
    'M140 168 C 140 200, 316 200, 316 232 M316 366 C 316 398, 140 398, 140 430'
  )

  function cardEl(r: ComponentPublicInstance | null): HTMLElement | null {
    return (r?.$el as HTMLElement) ?? null
  }

  function measure() {
    const stage = stageEl.value
    const menu = cardEl(cardMenuEl.value)
    const store = cardEl(cardStoreEl.value)
    const studio = cardEl(cardStudioEl.value)
    if (!stage || !menu || !store || !studio) return

    const stageRect = stage.getBoundingClientRect()
    // The mobile breakpoint visually scales the whole stage via
    // transform — getBoundingClientRect reflects that post-scale size, so
    // dividing it back out keeps path coordinates in the stage's own
    // (unscaled) viewBox units regardless of which breakpoint is active.
    const scale = stageRect.width / STAGE_W || 1

    const rel = (el: HTMLElement) => {
      const r = el.getBoundingClientRect()
      return {
        left: (r.left - stageRect.left) / scale,
        top: (r.top - stageRect.top) / scale,
        bottom: (r.bottom - stageRect.top) / scale,
        width: r.width / scale,
        height: r.height / scale
      }
    }

    const menuR = rel(menu)
    const storeR = rel(store)
    const studioR = rel(studio)

    const menuBottom = { x: menuR.left + menuR.width / 2, y: menuR.bottom }
    const storeLeft = { x: storeR.left - 4, y: storeR.top + storeR.height / 2 }
    const storeBottom = { x: storeR.left + storeR.width / 2, y: storeR.bottom }
    const studioTop = { x: studioR.left + studioR.width / 2, y: studioR.top }

    const midA = menuBottom.y + (storeLeft.y - menuBottom.y) / 2
    const midB = storeBottom.y + (studioTop.y - storeBottom.y) / 2

    pathD.value =
      `M${menuBottom.x} ${menuBottom.y} C ${menuBottom.x} ${midA}, ${storeLeft.x} ${midA}, ${storeLeft.x} ${storeLeft.y}` +
      ` M${storeBottom.x} ${storeBottom.y} C ${storeBottom.x} ${midB}, ${studioTop.x} ${midB}, ${studioTop.x} ${studioTop.y}`

    stageH.value = Math.max(DEFAULT_STAGE_H, Math.round(studioR.bottom + 24))
  }

  let resizeTimer: ReturnType<typeof setTimeout> | null = null
  function scheduleMeasure() {
    if (resizeTimer) clearTimeout(resizeTimer)
    resizeTimer = setTimeout(measure, 150)
  }

  onMounted(() => {
    measure()
    // Catches a late web-font swap reflowing label widths after first paint.
    setTimeout(measure, 300)
    window.addEventListener('resize', scheduleMeasure)
  })
  onUnmounted(() => {
    window.removeEventListener('resize', scheduleMeasure)
    if (resizeTimer) clearTimeout(resizeTimer)
  })

  const gridXLines = [110, 220, 330]
  const gridYLines = computed(() => {
    const lines: number[] = []
    for (let y = 180; y < stageH.value; y += 180) lines.push(y)
    return lines
  })

  const dotStyle = computed(() => ({ offsetPath: `path('${pathD.value}')` }))
</script>

<style scoped>
  .nx-hero {
    padding: 56px 0 72px;
  }

  .nx-hero__grid {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 48px;
    align-items: center;
  }

  .nx-hero__eyebrow {
    color: var(--nx-orange);
    margin: 0 0 20px;
  }

  .nx-hero__title {
    font-size: clamp(3.5rem, 9.2vw, 9rem);
    line-height: 0.9;
    margin: 0 0 28px;
  }
  .nx-hero__line {
    display: block;
  }
  .nx-hero__accent {
    color: var(--nx-orange);
  }

  .nx-hero__lead {
    max-width: 46ch;
    padding-left: 4px;
    margin: 0 0 32px;
    font-size: 19px;
  }

  .nx-hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
  }

  .nx-hero-anim {
    opacity: 0;
    animation: nx-fade-up 750ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  /* ── Right visual ───────────────────────────────────────────────────── */
  /* A fixed-size stage (~440×540, height corrected to real content via JS)
     so card overlap and the connecting path can be reasoned about in real
     pixels instead of percentages drifting with content height. */
  .nx-hero__visual {
    --stage-h: 540px;
    position: relative;
    width: 440px;
    height: var(--stage-h);
    margin-inline: auto;
    overflow: hidden;
  }
  .nx-hero__stage {
    position: absolute;
    /* Top offset only — the first card's own lift animation moves it
       -6px on arrival, which the wrapper's overflow: hidden would
       otherwise clip since the card sits flush against y:0. */
    top: 8px;
    right: 0;
    bottom: 0;
    left: 0;
    width: 440px;
    height: var(--stage-h);
  }
  .nx-hero__grid-svg,
  .nx-hero__path-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  .nx-hero__path-svg {
    z-index: 0;
  }
  .nx-hero__visual-dot {
    fill: var(--nx-orange);
    opacity: 0;
  }
  @supports (offset-path: path('M0 0 L1 1')) {
    .nx-hero__visual-dot {
      opacity: 1;
      animation: nx-hero-dot-travel 9s linear infinite;
    }
  }
  @keyframes nx-hero-dot-travel {
    from {
      offset-distance: 0%;
    }
    to {
      offset-distance: 100%;
    }
  }

  /* Normal document flow (flex column), not absolute percentages — a gap
     this large can never be eaten by overlap, regardless of how tall any
     one card's content renders. Horizontal zig-zag comes from align-self
     alone, which is why bands can't collide vertically either. */
  .nx-hero__card {
    position: relative;
    z-index: 1;
    width: 280px;
    /* Overrides NxFloatingFragment's own idle .nx-float bob — a second,
       purposeful animation on the same transform property can't compose
       with it, only replace it, so the generic float is traded for the
       arrival-synced lift below instead of fighting it. */
    animation: none;
  }
  .nx-hero__stage {
    display: flex;
    flex-direction: column;
    gap: 44px;
  }
  .nx-hero__card--1 {
    align-self: flex-start;
  }
  .nx-hero__card--2 {
    align-self: flex-end;
  }
  .nx-hero__card--3 {
    align-self: flex-start;
  }

  .nx-hero__card--1 {
    animation: nx-hero-card1-activate 9s linear infinite;
  }
  .nx-hero__card--2 {
    animation: nx-hero-card2-activate 9s linear infinite;
  }
  .nx-hero__card--3 {
    animation: nx-hero-card3-activate 9s linear infinite;
  }
  @keyframes nx-hero-card1-activate {
    0%, 8% { transform: translateY(0); border-color: var(--nx-ink); }
    13% { transform: translateY(-6px); border-color: var(--nx-orange); }
    20%, 100% { transform: translateY(0); border-color: var(--nx-ink); }
  }
  @keyframes nx-hero-card2-activate {
    0%, 43% { transform: translateY(0); border-color: var(--nx-ink); }
    48% { transform: translateY(-6px); border-color: var(--nx-orange); }
    55%, 100% { transform: translateY(0); border-color: var(--nx-ink); }
  }
  @keyframes nx-hero-card3-activate {
    0%, 83% { transform: translateY(0); border-color: var(--nx-ink); }
    88% { transform: translateY(-6px); border-color: var(--nx-orange); }
    95%, 100% { transform: translateY(0); border-color: var(--nx-ink); }
  }

  .nx-hero__card-label {
    margin: 0 0 8px;
  }
  .nx-hero__card-head {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 10px;
  }
  .nx-hero__card-head .nx-hero__card-label {
    margin: 0;
    flex: 1;
    min-width: 0;
    font-size: 10px;
    letter-spacing: 0.08em;
    white-space: nowrap;
  }
  /* Two states stacked on top of each other, cross-fading — each card's
     pair flips once per 9s loop (synced below) in step with the dot
     travelling the dashed path, then resets at the loop seam. */
  .nx-hero__chip-stack {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 22px;
    min-width: 76px;
    flex: none;
  }
  .nx-hero__chip-state {
    position: absolute;
    inset: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    white-space: nowrap;
    font-family: var(--nx-font-mono);
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    padding: 3px 9px;
    border-radius: 6px;
    border: 1px solid var(--nx-line);
    color: var(--nx-mute);
    background: var(--nx-cream);
  }
  .nx-hero__chip-state--b {
    opacity: 0;
    color: var(--nx-orange);
    border-color: var(--nx-orange);
  }
  .nx-hero__chip-stack--1 .nx-hero__chip-state--a {
    animation: nx-hero-chip1-a 9s linear infinite;
  }
  .nx-hero__chip-stack--1 .nx-hero__chip-state--b {
    animation: nx-hero-chip1-b 9s linear infinite;
  }
  .nx-hero__chip-stack--2 .nx-hero__chip-state--a {
    animation: nx-hero-chip2-a 9s linear infinite;
  }
  .nx-hero__chip-stack--2 .nx-hero__chip-state--b {
    animation: nx-hero-chip2-b 9s linear infinite;
  }
  .nx-hero__chip-stack--3 .nx-hero__chip-state--a {
    animation: nx-hero-chip3-a 9s linear infinite;
  }
  .nx-hero__chip-stack--3 .nx-hero__chip-state--b {
    animation: nx-hero-chip3-b 9s linear infinite;
  }
  @keyframes nx-hero-chip1-a {
    0%, 10% { opacity: 1; }
    16%, 100% { opacity: 0; }
  }
  @keyframes nx-hero-chip1-b {
    0%, 10% { opacity: 0; }
    16%, 100% { opacity: 1; }
  }
  @keyframes nx-hero-chip2-a {
    0%, 45% { opacity: 1; }
    51%, 100% { opacity: 0; }
  }
  @keyframes nx-hero-chip2-b {
    0%, 45% { opacity: 0; }
    51%, 100% { opacity: 1; }
  }
  @keyframes nx-hero-chip3-a {
    0%, 85% { opacity: 1; }
    91%, 100% { opacity: 0; }
  }
  @keyframes nx-hero-chip3-b {
    0%, 85% { opacity: 0; }
    91%, 100% { opacity: 1; }
  }
  .nx-hero__card-meta {
    margin: 0 0 6px;
    font-size: 14px;
    color: var(--nx-mute);
  }
  .nx-hero__card-price {
    margin: 0 0 10px;
    font-weight: 700;
    font-size: 18px;
    color: var(--nx-ink);
  }
  .nx-hero__progress {
    height: 4px;
    border-radius: 999px;
    background: var(--nx-tint);
    overflow: hidden;
  }
  .nx-hero__progress span {
    display: block;
    width: 65%;
    height: 100%;
    background: var(--nx-orange);
  }

  .nx-hero__menu-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .nx-hero__menu-thumb {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    background: var(--nx-tint);
    flex-shrink: 0;
  }
  .nx-hero__menu-copy {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }
  .nx-hero__menu-name {
    font-weight: 700;
    font-size: 14px;
    color: var(--nx-ink);
  }
  .nx-hero__menu-price {
    font-size: 13px;
    color: var(--nx-mute);
  }
  .nx-hero__menu-add {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: var(--nx-orange);
    color: var(--nx-cream);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    flex-shrink: 0;
  }

  .nx-hero__booking {
    border-left: 3px solid var(--nx-orange);
    padding-left: 12px;
  }
  .nx-hero__booking-title {
    margin: 0 0 4px;
    font-weight: 700;
    color: var(--nx-ink);
  }
  .nx-hero__booking-meta {
    margin: 0;
  }

  .nx-hero__strip {
    margin-top: 48px;
  }
  .nx-hero__strip-accent {
    color: var(--nx-orange);
  }

  /* Stacks a bit above 1024px specifically so the diagram's own two-column
     grid track always has the full ~440px stage width to itself, rather
     than being squeezed into a narrow 0.9fr column at exactly 1024px. */
  @media (max-width: 1100px) {
    .nx-hero__grid {
      grid-template-columns: 1fr;
    }
    .nx-hero__lead {
      padding-left: 0;
    }
  }

  /* Scales the whole diagram as one unit — cards, path and grid together —
     instead of reflowing the cards into a plain stacked list, which is
     what broke the path/grid alignment in the first place. */
  @media (max-width: 520px) {
    .nx-hero__visual {
      width: 352px;
      height: calc(var(--stage-h) * 0.8);
    }
    .nx-hero__stage {
      transform: scale(0.8);
      transform-origin: top left;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .nx-hero-anim {
      opacity: 1;
      animation: none;
    }
    /* Cards settle on their final status rather than both states showing
       opacity: 1 at once (the sitewide blanket rule stops the animation but
       doesn't know which of the two stacked states should win). */
    .nx-page .nx-hero__chip-state--a {
      display: none;
    }
  }
</style>
