<template>
  <section id="products" class="nx-section nx-products-index">
    <div class="nx-container">
      <div class="nx-products-index__head nx-reveal">
        <div>
          <span class="nx-mono nx-mono--accent">{{ t('home.products_index.eyebrow') }}</span>
          <h2 class="nx-products-index__title">{{ t('home.products_index.title') }}</h2>
        </div>
        <p class="nx-products-index__side">
          {{ t('home.products_index.lead') }}
        </p>
      </div>

      <div class="nx-products-index__rows">
        <NxProductRow
          number="01"
          :name="storeProduct?.name || ''"
          :description="storeProduct?.summary || storeProduct?.description || ''"
          href="#store"
        >
          <template #preview>
            <NxBrowserFrame>
              <div class="nx-products-index__kpis">
                <div class="nx-products-index__kpi">
                  <span class="nx-mono">{{ t('home.products_index.kpi_revenue') }}</span>
                  <strong><NxCountUp :value="4120" prefix="$" /></strong>
                </div>
                <div class="nx-products-index__kpi">
                  <span class="nx-mono">{{ t('home.products_index.kpi_orders') }}</span>
                  <strong><NxCountUp :value="186" /></strong>
                </div>
                <div class="nx-products-index__kpi">
                  <span class="nx-mono">{{ t('home.products_index.kpi_avg_order') }}</span>
                  <strong><NxCountUp :value="22.15" prefix="$" :decimals="2" /></strong>
                </div>
              </div>
            </NxBrowserFrame>
          </template>
        </NxProductRow>

        <NxProductRow
          number="02"
          :name="menuProduct?.name || ''"
          :description="menuProduct?.summary || menuProduct?.description || ''"
          href="#menu"
          reverse
        >
          <template #preview>
            <div class="nx-products-index__menu-preview">
              <NxPhoneFrame class="nx-products-index__menu-phone">
                <p class="nx-mono">{{ t('home.products_index.cafe_name') }}</p>
                <div class="nx-products-index__menu-item">
                  <span class="nx-products-index__menu-thumb" />
                  <span>
                    <strong>{{ t('home.products_index.menu_item_1') }}</strong>
                    <span class="nx-products-index__menu-price">$3.50</span>
                  </span>
                </div>
                <div class="nx-products-index__menu-item">
                  <span class="nx-products-index__menu-thumb" />
                  <span>
                    <strong>{{ t('home.products_index.menu_item_2') }}</strong>
                    <span class="nx-products-index__menu-price">$4.00</span>
                  </span>
                </div>
              </NxPhoneFrame>
              <div class="nx-qr" role="img" :aria-label="t('home.products_index.qr_aria_label')">
                <span v-for="(on, i) in qrPattern" :key="i" :class="{ 'is-on': on }" />
                <span class="nx-qr__scan" aria-hidden="true" />
                <span class="nx-qr__flash" aria-hidden="true" />
              </div>
            </div>
          </template>
        </NxProductRow>

        <NxProductRow
          number="03"
          :name="studioProduct?.name || ''"
          :description="studioProduct?.summary || studioProduct?.description || ''"
          href="#studio"
        >
          <template #preview>
            <div class="nx-cal-strip nx-scroll-x">
              <div
                v-for="day in calendarDays"
                :key="day.key"
                class="nx-cal-strip__day"
                :class="{ 'is-today': day.today }"
              >
                <span class="nx-mono">{{ day.label }}</span>
                <span class="nx-cal-strip__slot" :class="{ 'is-booked': day.booked }" />
                <span class="nx-cal-strip__slot" :class="{ 'is-booked': day.booked2 }" />
              </div>
            </div>
          </template>
        </NxProductRow>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()

  // Own useAsyncData key — see the comment in NxAboutCta.vue for why this
  // can't share a key with the other components that also call
  // fetchProducts() (NxFeaturedLarge.vue / NxFeaturedProducts.vue).
  const productsStore = useProductsStore()
  await useAsyncData('products-index-rows', () => productsStore.fetchProducts())
  const storeProduct = computed(() => productsStore.products.find(p => p.slug === 'smart-store'))
  const menuProduct = computed(() => productsStore.products.find(p => p.slug === 'menu'))
  const studioProduct = computed(() => productsStore.products.find(p => p.slug === 'photo-studio'))

  const qrPattern = [
    1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1,
    0, 1, 1, 1
  ].map(Boolean)

  const calendarDays = [
    { key: 'mon', label: t('home.products_index.day_mon'), booked: true, booked2: false },
    { key: 'tue', label: t('home.products_index.day_tue'), booked: false, booked2: true },
    {
      key: 'wed',
      label: t('home.products_index.day_wed'),
      booked: true,
      booked2: true,
      today: true
    },
    { key: 'thu', label: t('home.products_index.day_thu'), booked: false, booked2: false },
    { key: 'fri', label: t('home.products_index.day_fri'), booked: true, booked2: false }
  ]
</script>

<style scoped>
  .nx-products-index__head {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 32px;
    align-items: end;
    margin-bottom: 56px;
  }
  .nx-products-index__title {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    margin: 10px 0 0;
  }
  .nx-products-index__side {
    color: var(--nx-mute);
    font-size: 17px;
    max-width: 38ch;
  }

  .nx-products-index__kpis {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
  }
  .nx-products-index__kpi {
    padding: 24px;
    border-left: 1px solid var(--nx-line);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .nx-products-index__kpi:first-child {
    border-left: none;
  }
  .nx-products-index__kpi strong {
    font-size: 24px;
    color: var(--nx-ink);
  }

  .nx-products-index__menu-preview {
    position: relative;
  }
  .nx-products-index__menu-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 0;
    border-top: 1px solid var(--nx-line);
    font-size: 14px;
  }
  .nx-products-index__menu-item span:last-child {
    display: flex;
    flex-direction: column;
  }
  .nx-products-index__menu-thumb {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: var(--nx-tint);
    flex-shrink: 0;
  }
  .nx-products-index__menu-price {
    color: var(--nx-mute);
    font-size: 13px;
  }

  .nx-qr {
    position: absolute;
    bottom: 10px;
    right: -8px;
    width: 72px;
    height: 72px;
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 2px;
    padding: 8px;
    background: var(--nx-surface);
    border: 1px solid var(--nx-line);
    border-radius: 8px;
    overflow: hidden;
  }
  .nx-qr span {
    border-radius: 1px;
  }
  .nx-qr span.is-on {
    background: var(--nx-ink);
  }

  /* Scans top to bottom, then the whole code "locks" with a soft terracotta
     flash, then rests before sweeping again — a single keyframe timeline
     per element, synced by sharing one duration, with real still time
     between cycles rather than an unbroken continuous sweep. */
  .nx-qr__scan {
    position: absolute;
    left: 4px;
    right: 4px;
    top: 4px;
    height: 2px;
    border-radius: 999px;
    background: var(--nx-orange);
    box-shadow: 0 0 6px 0 color-mix(in srgb, var(--nx-orange) 70%, transparent);
    animation: nx-qr-scan 5s ease-in-out infinite;
  }
  .nx-qr__flash {
    position: absolute;
    inset: 0;
    background: var(--nx-orange);
    opacity: 0;
    pointer-events: none;
    animation: nx-qr-flash 5s ease-in-out infinite;
  }

  @keyframes nx-qr-scan {
    0% {
      transform: translateY(0);
      opacity: 1;
    }
    48% {
      transform: translateY(60px);
      opacity: 1;
    }
    52%,
    100% {
      transform: translateY(60px);
      opacity: 0;
    }
  }
  @keyframes nx-qr-flash {
    0%,
    50% {
      opacity: 0;
    }
    56% {
      opacity: 0.4;
    }
    64%,
    100% {
      opacity: 0;
    }
  }

  .nx-cal-strip {
    display: flex;
    gap: 2px;
  }
  .nx-cal-strip__day {
    flex: 1;
    min-width: 72px;
    padding: 16px 10px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    border-left: 1px solid var(--nx-line);
  }
  .nx-cal-strip__day:first-child {
    border-left: none;
  }
  .nx-cal-strip__day.is-today {
    background: color-mix(in srgb, var(--nx-orange) 8%, transparent);
  }
  .nx-cal-strip__slot {
    display: block;
    height: 22px;
    border-radius: 6px;
    background: var(--nx-tint);
  }
  .nx-cal-strip__slot.is-booked {
    background: var(--nx-ink);
    opacity: 0.08;
  }
  .nx-cal-strip__day.is-today .nx-cal-strip__slot.is-booked {
    background: var(--nx-orange);
    opacity: 0.25;
  }

  @media (max-width: 640px) {
    .nx-products-index__head {
      grid-template-columns: 1fr;
    }
    .nx-qr {
      position: static;
      margin-top: 16px;
    }
  }
</style>
