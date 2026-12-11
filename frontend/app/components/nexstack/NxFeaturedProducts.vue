<template>
  <section id="featured" class="nx-section nx-featured-products">
    <div class="nx-container">
      <div class="nx-reveal">
        <span class="nx-mono">{{ t('products.featured.eyebrow') }}</span>
        <h2 class="nx-featured-products__title">{{ t('products.featured.title') }}</h2>
      </div>

      <NxFeaturedLarge class="nx-reveal" />

      <div class="nx-featured-products__grid nx-reveal">
        <NxFeaturedTile
          :category-line="t('products.featured.menu_category_line')"
          :name="menuProduct?.name || ''"
          :description="menuProduct?.summary || menuProduct?.description || ''"
          :chips="menuChips"
          :href="localePath('/#menu')"
          :span="5"
        >
          <template #icon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <rect x="4" y="4" width="7" height="7" rx="1" />
              <rect x="13" y="4" width="7" height="7" rx="1" />
              <rect x="4" y="13" width="7" height="7" rx="1" />
              <path d="M15.5 15.5h5v5h-5z" />
            </svg>
          </template>
          <template #preview>
            <div class="nx-featured-products__menu-crop">
              <NxPhoneFrame>
                <p class="nx-mono">Golden Hour Café</p>
                <div class="nx-featured-products__menu-row">
                  <span class="nx-featured-products__menu-thumb" />
                  <span><strong>Flat white</strong><span>$3.50</span></span>
                </div>
                <div class="nx-featured-products__menu-row">
                  <span class="nx-featured-products__menu-thumb" />
                  <span><strong>Iced latte</strong><span>$4.00</span></span>
                </div>
                <div class="nx-featured-products__menu-row">
                  <span class="nx-featured-products__menu-thumb" />
                  <span><strong>Butter croissant</strong><span>$2.75</span></span>
                </div>
                <button type="button" class="nx-btn nx-btn--primary nx-featured-products__menu-cta">
                  {{ t('products.common.view_order_cta') }}
                </button>
              </NxPhoneFrame>
            </div>
          </template>
        </NxFeaturedTile>

        <NxFeaturedTile
          :category-line="t('products.featured.studio_category_line')"
          :name="studioProduct?.name || ''"
          :description="studioProduct?.summary || studioProduct?.description || ''"
          :chips="[t('products.featured.studio_chip_early_access'), t('products.featured.studio_chip_bookings'), t('products.featured.studio_chip_clients')]"
          :href="localePath('/#studio')"
          :span="7"
        >
          <template #icon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.5l2-2h7l2 2H21a2 2 0 0 1 2 2Z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </template>
          <template #preview>
            <NxBrowserFrame>
              <div class="nx-featured-products__calendar nx-scroll-x">
                <div class="nx-featured-products__cal-row nx-featured-products__cal-row--head">
                  <span />
                  <span v-for="day in days" :key="day" class="nx-mono">{{ t(dayLabelKeys[day] ?? '') }}</span>
                </div>
                <div v-for="time in times" :key="time" class="nx-featured-products__cal-row">
                  <span class="nx-mono">{{ time }}</span>
                  <span
                    v-for="day in days"
                    :key="day + time"
                    class="nx-featured-products__cal-slot"
                    :class="slotClass(day, time)"
                  />
                </div>
              </div>
            </NxBrowserFrame>
          </template>
        </NxFeaturedTile>

        <NxFutureRow />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()
  const localePath = useLocalePath()

  // Own useAsyncData key — see the comment in NxAboutCta.vue for why this
  // can't share a key with NxFeaturedLarge.vue's own fetchProducts() call.
  const productsStore = useProductsStore()
  await useAsyncData('featured-products-tiles', () => productsStore.fetchProducts())
  const menuProduct = computed(() => productsStore.products.find(p => p.slug === 'menu'))
  const studioProduct = computed(() => productsStore.products.find(p => p.slug === 'photo-studio'))
  const menuChips = computed(() => [
    ...(menuProduct.value?.status === 'live' ? [t('products.common.available')] : []),
    t('products.featured.menu_chip_qr'),
    t('products.featured.menu_chip_edit_live')
  ])

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  const dayLabelKeys: Record<string, string> = {
    Mon: 'products.common.day_mon',
    Tue: 'products.common.day_tue',
    Wed: 'products.common.day_wed',
    Thu: 'products.common.day_thu',
    Fri: 'products.common.day_fri'
  }
  const times = ['09:00', '11:00', '14:00']

  const schedule: Record<string, 'booked' | 'new'> = {
    'Mon-09:00': 'booked',
    'Tue-11:00': 'booked',
    'Wed-14:00': 'new',
    'Thu-09:00': 'booked',
    'Fri-11:00': 'booked'
  }

  function slotClass(day: string, time: string) {
    const status = schedule[`${day}-${time}`]
    return status ? `is-${status}` : ''
  }
</script>

<style scoped>
  .nx-featured-products__title {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    margin: 10px 0 0;
  }

  .nx-featured-products__grid {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    border-top: 1px solid var(--nx-line);
    border-left: 1px solid var(--nx-line);
    margin-top: 16px;
  }

  .nx-featured-products__menu-crop {
    height: 260px;
    overflow: hidden;
  }
  .nx-featured-products__menu-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 0;
    border-top: 1px solid var(--nx-line);
    font-size: 13px;
  }
  .nx-featured-products__menu-row:first-of-type {
    border-top: none;
  }
  .nx-featured-products__menu-row span:last-child {
    display: flex;
    flex-direction: column;
  }
  .nx-featured-products__menu-row span:last-child strong {
    color: var(--nx-ink);
  }
  .nx-featured-products__menu-row span:last-child span {
    color: var(--nx-mute);
    font-size: 12px;
  }
  .nx-featured-products__menu-thumb {
    width: 30px;
    height: 30px;
    border-radius: 8px;
    background: var(--nx-tint);
    flex-shrink: 0;
  }
  .nx-featured-products__menu-cta {
    width: 100%;
    margin-top: 10px;
    border: none;
  }

  .nx-featured-products__calendar {
    min-width: 420px;
    padding: 16px;
  }
  .nx-featured-products__cal-row {
    display: grid;
    grid-template-columns: 50px repeat(5, 1fr);
    gap: 6px;
    align-items: center;
  }
  .nx-featured-products__cal-row + .nx-featured-products__cal-row {
    margin-top: 6px;
  }
  .nx-featured-products__cal-row--head span {
    text-align: center;
  }
  .nx-featured-products__cal-slot {
    display: block;
    height: 30px;
    border-radius: 6px;
    border: 1px solid var(--nx-line);
    background: transparent;
  }
  .nx-featured-products__cal-slot.is-booked {
    background: var(--nx-tint);
    border-color: var(--nx-tint);
  }
  .nx-featured-products__cal-slot.is-new {
    background: color-mix(in srgb, var(--nx-orange) 12%, transparent);
    border: 1.5px solid var(--nx-orange);
  }

  @media (max-width: 860px) {
    .nx-featured-products__grid {
      grid-template-columns: 1fr;
    }
  }
</style>
