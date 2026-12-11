<template>
  <article class="nx-featured-large">
    <div class="nx-featured-large__text">
      <div class="nx-featured-large__head">
        <span class="nx-featured-large__icon" aria-hidden="true">
          <svg viewBox="0 0 44 44" fill="none" stroke="var(--nx-orange)" stroke-width="1.5">
            <rect x="6" y="6" width="32" height="32" rx="6" />
            <path d="M13 18h18M13 24h10" stroke-linecap="round" />
            <circle cx="29" cy="24" r="2.4" fill="var(--nx-orange)" stroke="none" />
          </svg>
        </span>
        <span class="nx-mono">{{ t('products.featured.large_category_line') }}</span>
      </div>
      <h3 class="nx-featured-large__name">{{ product?.name }}</h3>
      <p class="nx-featured-large__desc">{{ product?.summary || product?.description }}</p>

      <div class="nx-featured-large__chips">
        <span class="nx-featured-large__chip">{{ t('products.featured.large_chip_category') }}</span>
        <span v-if="product?.status === 'live'" class="nx-featured-large__chip is-available">{{ t('products.common.available') }}</span>
      </div>

      <NxFeatureList
        lettered
        :items="[
          { title: t('products.featured.large_feature_1') },
          { title: t('products.featured.large_feature_2') },
          { title: t('products.featured.large_feature_3') },
          { title: t('products.featured.large_feature_4') }
        ]"
      />

      <a :href="localePath('/#store')" class="nx-link nx-featured-large__link"
        >{{ t('products.common.explore') }} {{ product?.name }} <NxArrowIcon
      /></a>
    </div>

    <div class="nx-featured-large__preview">
      <div class="nx-featured-large__preview-frame">
        <NxBrowserFrame>
          <div class="nx-featured-large__body">
            <aside class="nx-featured-large__sidebar">
              <span
                v-for="item in navItems"
                :key="item"
                class="nx-featured-large__nav-item"
                :class="{ 'is-active': item === 'Dashboard' }"
                >{{ t(navItemLabelKeys[item] ?? '') }}</span
              >
            </aside>

            <div class="nx-featured-large__main">
              <div class="nx-featured-large__main-head">
                <h4>{{ t('products.featured.large_sales_overview') }}</h4>
                <span class="nx-featured-large__week-chip">{{ t('products.featured.large_this_week') }}</span>
              </div>

              <div class="nx-featured-large__kpis">
                <div class="nx-featured-large__kpi">
                  <span class="nx-mono">{{ t('products.common.kpi_revenue') }}</span>
                  <strong>$6,480</strong>
                </div>
                <div class="nx-featured-large__kpi">
                  <span class="nx-mono">{{ t('products.common.nav_orders') }}</span>
                  <strong>312</strong>
                </div>
                <div class="nx-featured-large__kpi">
                  <span class="nx-mono">{{ t('products.common.kpi_low_stock') }}</span>
                  <strong>3</strong>
                </div>
              </div>

              <div class="nx-featured-large__chart-card">
                <NxSalesChart />
              </div>

              <div class="nx-featured-large__order">
                <span>{{ t('products.featured.large_order_sample') }}</span>
                <span class="nx-featured-large__paid-chip">{{ t('products.featured.large_paid') }}</span>
              </div>
            </div>
          </div>
        </NxBrowserFrame>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
  const { t } = useI18n()
  const localePath = useLocalePath()

  // Own useAsyncData key — see the comment in NxAboutCta.vue for why this
  // can't share a key with the other components on this page that also
  // call fetchProducts() (NxFeaturedProducts.vue).
  const productsStore = useProductsStore()
  await useAsyncData('featured-large-products', () => productsStore.fetchProducts())
  const product = computed(() => productsStore.products.find(p => p.slug === 'smart-store'))

  const navItems = ['Dashboard', 'Sales', 'Orders', 'Inventory', 'Customers', 'Staff']
  const navItemLabelKeys: Record<string, string> = {
    Dashboard: 'products.common.nav_dashboard',
    Sales: 'products.common.nav_sales',
    Orders: 'products.common.nav_orders',
    Inventory: 'products.common.nav_inventory',
    Customers: 'products.common.nav_customers',
    Staff: 'products.common.nav_staff'
  }
</script>

<style scoped>
  .nx-featured-large {
    display: grid;
    grid-template-columns: 0.75fr 1.25fr;
    gap: 56px;
    align-items: center;
    padding: 56px 0;
  }

  /* Grid items default to min-width: auto — without this, the dashboard
     preview's own min-width would force this whole grid track (and its
     sibling column) wider than the viewport instead of just scrolling
     inside its frame's own nx-scroll-x body. */
  .nx-featured-large__text,
  .nx-featured-large__preview {
    min-width: 0;
  }

  .nx-featured-large__head {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 20px;
  }

  .nx-featured-large__icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 44px;
    height: 44px;
    border: 1px solid var(--nx-line);
    border-radius: 8px;
  }

  .nx-featured-large__name {
    font-size: clamp(2.5rem, 5vw, 4.5rem);
    margin: 10px 0 14px;
  }
  .nx-featured-large__desc {
    margin: 0 0 20px;
    max-width: 44ch;
  }

  .nx-featured-large__chips {
    display: flex;
    gap: 8px;
    margin-bottom: 28px;
  }
  .nx-featured-large__chip {
    font-size: 12px;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 6px;
    border: 1px solid var(--nx-line);
    color: var(--nx-mute);
  }
  .nx-featured-large__chip.is-available {
    border-color: var(--nx-orange);
    color: var(--nx-orange);
  }

  .nx-featured-large__link {
    margin-top: 28px;
    display: inline-flex;
  }

  .nx-featured-large__preview-frame {
    min-width: 0;
    transition: transform 500ms ease;
  }
  .nx-featured-large:hover .nx-featured-large__preview-frame {
    transform: translateY(-6px);
    --nx-frame-border: var(--nx-orange);
  }

  .nx-featured-large__body {
    display: flex;
    min-width: 640px;
  }
  .nx-featured-large__sidebar {
    min-width: 150px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    padding: 18px 0;
    border-right: 1px solid var(--nx-line);
  }
  .nx-featured-large__nav-item {
    padding: 9px 18px;
    font-size: 13px;
    font-weight: 600;
    color: var(--nx-mute);
    border-left: 2px solid transparent;
  }
  .nx-featured-large__nav-item.is-active {
    color: var(--nx-ink);
    border-left-color: var(--nx-orange);
    background: var(--nx-tint);
  }

  .nx-featured-large__main {
    flex: 1;
    min-width: 0;
    padding: 20px;
  }
  .nx-featured-large__main-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }
  .nx-featured-large__main-head h4 {
    margin: 0;
    font-size: 18px;
  }
  .nx-featured-large__week-chip {
    font-size: 12px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 6px;
    background: var(--nx-tint);
    color: var(--nx-body);
  }

  .nx-featured-large__kpis {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: var(--nx-line);
    border: 1px solid var(--nx-line);
    border-radius: 8px;
    overflow: hidden;
    margin-bottom: 16px;
  }
  .nx-featured-large__kpi {
    background: var(--nx-surface);
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .nx-featured-large__kpi strong {
    font-size: 19px;
    color: var(--nx-ink);
  }

  .nx-featured-large__chart-card {
    border: 1px solid var(--nx-line);
    border-radius: 8px;
    padding: 14px;
    margin-bottom: 16px;
  }

  .nx-featured-large__order {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border: 1px solid var(--nx-line);
    border-radius: 8px;
    padding: 12px 16px;
    font-size: 14px;
    color: var(--nx-ink);
  }
  .nx-featured-large__paid-chip {
    font-size: 11px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 6px;
    border: 1px solid var(--nx-orange);
    color: var(--nx-orange);
  }

  @media (max-width: 860px) {
    .nx-featured-large {
      grid-template-columns: 1fr;
      gap: 32px;
    }
  }
</style>
