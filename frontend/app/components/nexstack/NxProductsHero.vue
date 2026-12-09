<template>
  <section class="nx-products-hero">
    <div class="nx-container nx-products-hero__top">
      <div class="nx-products-hero__copy">
        <p class="nx-mono nx-mono--accent nx-products-hero__eyebrow nx-hero-anim" style="animation-delay: 0ms">
          {{ t('products.hero.eyebrow') }}
        </p>
        <h1 class="nx-products-hero__title nx-hero-anim" style="animation-delay: 120ms">
          <span class="nx-products-hero__title-word">{{ t('products.hero.title_main_word') }}</span>
          {{ t('products.hero.title_main_rest') }}
          <span class="nx-products-hero__accent">{{ t('products.hero.title_accent') }}</span>
        </h1>
      </div>

      <div class="nx-products-hero__aside nx-hero-anim" style="animation-delay: 240ms">
        <p class="nx-products-hero__lead">
          {{ t('products.hero.lead') }}
        </p>
        <div class="nx-products-hero__actions">
          <a href="#directory" class="nx-btn nx-btn--primary">{{ t('products.hero.cta_browse') }}</a>
          <a href="#featured" class="nx-btn nx-btn--outline">{{ t('products.hero.cta_featured') }}</a>
        </div>
      </div>
    </div>

    <div class="nx-container">
      <div class="nx-products-hero__devices nx-hero-anim" style="animation-delay: 360ms" aria-hidden="true">
        <NxBrowserFrame class="nx-products-hero__device nx-products-hero__device--desktop" style="animation-delay: -1s">
          <div class="nx-hero-store">
            <aside class="nx-hero-store__sidebar">
              <span
                v-for="item in navItems"
                :key="item"
                class="nx-hero-store__nav-item"
                :class="{ 'is-active': item === 'Dashboard' }"
                >{{ t(navItemLabelKeys[item] ?? '') }}</span
              >
            </aside>
            <div class="nx-hero-store__main">
              <div class="nx-hero-store__kpis">
                <div class="nx-hero-store__kpi">
                  <span class="nx-mono">{{ t('products.common.kpi_revenue') }}</span>
                  <strong>$6,480</strong>
                </div>
                <div class="nx-hero-store__kpi">
                  <span class="nx-mono">{{ t('products.common.nav_orders') }}</span>
                  <strong>312</strong>
                </div>
                <div class="nx-hero-store__kpi">
                  <span class="nx-mono">{{ t('products.common.kpi_low_stock') }}</span>
                  <strong>3</strong>
                </div>
              </div>
              <NxSalesChart />
            </div>
          </div>
        </NxBrowserFrame>

        <NxTabletFrame class="nx-products-hero__device nx-products-hero__device--tablet" style="animation-delay: -4s">
          <div class="nx-hero-studio nx-scroll-x">
            <div class="nx-hero-studio__row nx-hero-studio__row--head">
              <span />
              <span v-for="day in days" :key="day" class="nx-mono">{{
                t(dayLabelKeys[day] ?? '')
              }}</span>
            </div>
            <div v-for="time in ['09:00', '11:00', '14:00']" :key="time" class="nx-hero-studio__row">
              <span class="nx-mono">{{ time }}</span>
              <span
                v-for="day in 5"
                :key="day"
                class="nx-hero-studio__slot"
                :class="{ 'is-booked': (day + Number(time.slice(0, 2))) % 3 === 0 }"
              />
            </div>
          </div>
        </NxTabletFrame>

        <NxPhoneFrame class="nx-products-hero__device nx-products-hero__device--phone" style="animation-delay: -6.5s">
          <div class="nx-hero-menu">
            <p class="nx-mono">Golden Hour Café</p>
            <div class="nx-hero-menu__chips">
              <span
                v-for="chip in menuChips"
                :key="chip"
                class="nx-hero-menu__chip"
                :class="{ 'is-active': chip === 'Coffee' }"
                >{{ t(menuChipLabelKeys[chip] ?? '') }}</span
              >
            </div>
            <button type="button" class="nx-btn nx-btn--primary nx-hero-menu__cta">
              {{ t('products.common.view_order_cta') }}
            </button>
          </div>
        </NxPhoneFrame>
      </div>

      <p class="nx-mono nx-products-hero__caption">{{ t('products.hero.caption') }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()

  const navItems = ['Dashboard', 'Sales', 'Orders', 'Inventory', 'Customers', 'Staff']
  const navItemLabelKeys: Record<string, string> = {
    Dashboard: 'products.common.nav_dashboard',
    Sales: 'products.common.nav_sales',
    Orders: 'products.common.nav_orders',
    Inventory: 'products.common.nav_inventory',
    Customers: 'products.common.nav_customers',
    Staff: 'products.common.nav_staff'
  }

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  const dayLabelKeys: Record<string, string> = {
    Mon: 'products.common.day_mon',
    Tue: 'products.common.day_tue',
    Wed: 'products.common.day_wed',
    Thu: 'products.common.day_thu',
    Fri: 'products.common.day_fri'
  }

  const menuChips = ['Coffee', 'Pastries']
  const menuChipLabelKeys: Record<string, string> = {
    Coffee: 'products.hero.menu_chip_coffee',
    Pastries: 'products.hero.menu_chip_pastries'
  }
</script>

<style scoped>
  .nx-products-hero {
    padding: 64px 0 56px;
  }

  .nx-products-hero__top {
    display: grid;
    grid-template-columns: 1fr 380px;
    gap: 48px;
    align-items: end;
    margin-bottom: 56px;
  }

  .nx-products-hero__eyebrow {
    color: var(--nx-orange);
    margin: 0 0 20px;
  }
  .nx-products-hero__title {
    font-size: clamp(3rem, 8.4vw, 8.25rem);
    line-height: 0.92;
    margin: 0;
  }
  .nx-products-hero__accent {
    color: var(--nx-orange);
  }
  /* Khmer-only: "tool" + "digital" is one compound phrase but Khmer has no
     spaces to hint that to the browser's line-breaker, so at narrow
     widths it was splitting mid-word. English doesn't have this problem
     (it's allowed to wrap normally here). */
  [lang='km'] .nx-products-hero__title-word {
    white-space: nowrap;
  }

  .nx-products-hero__aside {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .nx-products-hero__lead {
    margin: 0;
  }
  .nx-products-hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
  }

  .nx-hero-anim {
    opacity: 0;
    animation: nx-fade-up 750ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  .nx-products-hero__devices {
    position: relative;
    height: 600px;
  }

  .nx-products-hero__device {
    position: absolute;
    animation: nx-hero-device-float 8s ease-in-out infinite;
  }

  .nx-products-hero__device--desktop {
    top: 20px;
    left: 0;
    width: 66%;
    z-index: 1;
  }
  .nx-products-hero__device--tablet {
    bottom: 0;
    left: 6%;
    width: 34%;
    z-index: 2;
    box-shadow: 0 20px 40px rgba(23, 23, 23, 0.12);
  }
  .nx-products-hero__device--phone {
    top: 0;
    right: 2%;
    width: 19%;
    max-width: 220px;
    z-index: 3;
    box-shadow: 0 20px 40px rgba(23, 23, 23, 0.14);
  }

  @keyframes nx-hero-device-float {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-8px);
    }
  }

  .nx-products-hero__caption {
    margin-top: 16px;
  }

  /* ── Smart Store (desktop) ──────────────────────────────────────────── */
  .nx-hero-store {
    display: flex;
    min-width: 640px;
  }
  .nx-hero-store__sidebar {
    min-width: 150px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    padding: 16px 0;
    border-right: 1px solid var(--nx-line);
  }
  .nx-hero-store__nav-item {
    padding: 9px 18px;
    font-size: 13px;
    font-weight: 600;
    color: var(--nx-mute);
    border-left: 2px solid transparent;
  }
  .nx-hero-store__nav-item.is-active {
    color: var(--nx-ink);
    border-left-color: var(--nx-orange);
    background: var(--nx-tint);
  }
  .nx-hero-store__main {
    flex: 1;
    min-width: 0;
    padding: 20px;
  }
  .nx-hero-store__kpis {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: var(--nx-line);
    border: 1px solid var(--nx-line);
    border-radius: 8px;
    overflow: hidden;
    margin-bottom: 16px;
  }
  .nx-hero-store__kpi {
    background: var(--nx-surface);
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .nx-hero-store__kpi strong {
    font-size: 19px;
    color: var(--nx-ink);
  }

  /* ── Photo Studio (tablet) ───────────────────────────────────────────── */
  .nx-hero-studio {
    min-width: 360px;
  }
  .nx-hero-studio__row {
    display: grid;
    grid-template-columns: 44px repeat(5, 1fr);
    gap: 6px;
    align-items: center;
  }
  .nx-hero-studio__row + .nx-hero-studio__row {
    margin-top: 6px;
  }
  .nx-hero-studio__row--head span {
    text-align: center;
    font-size: 10px;
  }
  .nx-hero-studio__slot {
    display: block;
    height: 26px;
    border-radius: 6px;
    background: var(--nx-tint);
  }
  .nx-hero-studio__slot.is-booked {
    background: var(--nx-orange);
    opacity: 0.35;
  }

  /* ── Menu (phone) ─────────────────────────────────────────────────────── */
  .nx-hero-menu__chips {
    display: flex;
    gap: 6px;
    margin: 10px 0 14px;
  }
  .nx-hero-menu__chip {
    font-size: 11px;
    font-weight: 600;
    padding: 3px 9px;
    border-radius: 999px;
    border: 1px solid var(--nx-line);
    color: var(--nx-mute);
  }
  .nx-hero-menu__chip.is-active {
    background: var(--nx-ink);
    color: var(--nx-cream);
    border-color: var(--nx-ink);
  }
  .nx-hero-menu__cta {
    width: 100%;
    border: none;
  }

  @media (max-width: 960px) {
    .nx-products-hero__top {
      grid-template-columns: 1fr;
      align-items: start;
    }
  }

  @media (max-width: 860px) {
    .nx-products-hero__devices {
      height: auto;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .nx-products-hero__device {
      position: static;
      width: 100% !important;
      /* Flex items default to min-width: auto — without this, the Smart
         Store mockup's own min-width (sidebar + KPI tiles + chart) forces
         this whole flex item wider than the viewport instead of just
         scrolling inside its frame's own nx-scroll-x body. */
      min-width: 0;
    }
    .nx-products-hero__device--phone {
      max-width: 220px;
      margin-inline: auto;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .nx-hero-anim {
      opacity: 1;
      animation: none;
    }
    .nx-products-hero__device {
      animation: none;
    }
  }
</style>
