<template>
  <section id="store" class="nx-section nx-store">
    <div class="nx-container">
      <div class="nx-store__head nx-reveal">
        <div>
          <span class="nx-mono nx-mono--accent">{{ t('home.store_showcase.eyebrow') }}</span>
          <h2 class="nx-store__title">{{ t('home.store_showcase.title') }}</h2>
        </div>
        <a href="#store" class="nx-link">{{ t('home.store_showcase.explore') }} <NxArrowIcon /></a>
      </div>

      <NxBrowserFrame class="nx-reveal">
        <div ref="bodyEl" class="nx-store__body">
          <aside class="nx-store__sidebar" :aria-label="t('home.store_showcase.nav_aria_label')">
            <span
              v-for="item in navItems"
              :key="item.key"
              class="nx-store__nav-item"
              :class="{ 'is-active': item.key === 'dashboard' }"
              >{{ item.label }}</span
            >
          </aside>

          <div class="nx-store__main">
            <div class="nx-store__main-head">
              <h3 class="nx-store__main-title">{{ t('home.store_showcase.sales_overview') }}</h3>
              <span class="nx-store__week-chip">{{ t('home.store_showcase.this_week') }}</span>
            </div>

            <div class="nx-store__kpis">
              <div class="nx-store__kpi">
                <span class="nx-mono">{{ t('home.store_showcase.kpi_revenue') }}</span>
                <strong><NxCountUp :value="6480" prefix="$" /></strong>
              </div>
              <div class="nx-store__kpi">
                <span class="nx-mono">{{ t('home.store_showcase.kpi_orders') }}</span>
                <strong><NxCountUp :value="312" /></strong>
              </div>
              <div class="nx-store__kpi">
                <span class="nx-mono">{{ t('home.store_showcase.kpi_avg_order') }}</span>
                <strong><NxCountUp :value="20.77" prefix="$" :decimals="2" /></strong>
              </div>
            </div>

            <div class="nx-store__chart-card">
              <NxSalesChart />
            </div>

            <div class="nx-store__lower">
              <div class="nx-store__panel">
                <h4 class="nx-store__panel-title">{{ t('home.store_showcase.low_stock') }}</h4>
                <ul class="nx-store__stock-list">
                  <li v-for="(item, index) in stock" :key="item.name" class="nx-store__stock-item">
                    <div class="nx-store__stock-row">
                      <span>{{ item.name }}</span>
                      <span class="nx-mono">{{ item.pct }}%</span>
                    </div>
                    <div class="nx-store__progress">
                      <span
                        :style="{
                          width: (isRevealed ? item.pct : 0) + '%',
                          transitionDelay: stockDelay(index) + 'ms'
                        }"
                        :class="{ 'is-low': item.pct < 25 }"
                      />
                    </div>
                  </li>
                </ul>
              </div>

              <div class="nx-store__panel">
                <h4 class="nx-store__panel-title">{{ t('home.store_showcase.recent_orders') }}</h4>
                <table class="nx-store__table">
                  <thead>
                    <tr>
                      <th scope="col">{{ t('home.store_showcase.col_order') }}</th>
                      <th scope="col">{{ t('home.store_showcase.col_items') }}</th>
                      <th scope="col">{{ t('home.store_showcase.col_total') }}</th>
                      <th scope="col">{{ t('home.store_showcase.col_status') }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      v-for="(order, index) in orders"
                      :key="order.id"
                      class="nx-store__row"
                      :class="{ 'is-shown': isRevealed }"
                      :style="{ transitionDelay: rowDelay(index) + 'ms' }"
                    >
                      <td>{{ order.id }}</td>
                      <td>{{ order.items }}</td>
                      <td>{{ order.total }}</td>
                      <td>
                        <span
                          class="nx-store__status"
                          :class="[order.paid ? 'is-paid' : 'is-kitchen', { 'is-shown': isRevealed }]"
                          :style="{ transitionDelay: badgeDelay(index) + 'ms' }"
                          >{{ order.paid ? t('home.store_showcase.status_paid') : t('home.store_showcase.status_kitchen') }}</span
                        >
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </NxBrowserFrame>

      <NxFeatureList
        class="nx-store__features nx-reveal"
        direction="row"
        :items="[
          { title: t('home.store_showcase.feature_1_title'), description: t('home.store_showcase.feature_1_description') },
          { title: t('home.store_showcase.feature_2_title'), description: t('home.store_showcase.feature_2_description') },
          { title: t('home.store_showcase.feature_3_title'), description: t('home.store_showcase.feature_3_description') },
          { title: t('home.store_showcase.feature_4_title'), description: t('home.store_showcase.feature_4_description') }
        ]"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()

  const navItems = [
    { key: 'dashboard', label: t('home.store_showcase.nav_dashboard') },
    { key: 'sales', label: t('home.store_showcase.nav_sales') },
    { key: 'orders', label: t('home.store_showcase.nav_orders') },
    { key: 'inventory', label: t('home.store_showcase.nav_inventory') },
    { key: 'customers', label: t('home.store_showcase.nav_customers') },
    { key: 'staff', label: t('home.store_showcase.nav_staff') }
  ]

  const stock = [
    { name: t('home.store_showcase.stock_1'), pct: 18 },
    { name: t('home.store_showcase.stock_2'), pct: 64 },
    { name: t('home.store_showcase.stock_3'), pct: 8 }
  ]

  const orders = [
    { id: '#1042', items: 2, total: '$18.50', paid: true },
    { id: '#1041', items: 4, total: '$32.00', paid: false },
    { id: '#1040', items: 1, total: '$6.75', paid: true }
  ]

  // Low stock bars start filling only once NxSalesChart's own bar-by-bar
  // sequence (7 bars, staggered ~110ms, the last — always the peak bar —
  // finishing its grow+label fade around ~1.4s) has finished, so the two
  // mockups don't visually compete for attention at the same time.
  const STOCK_START_MS = 1500
  const STOCK_STAGGER_MS = 150
  const ROW_STAGGER_MS = 90
  // The badge pops in partway through its own row's slide-in (450ms, see
  // .nx-store__row's transition below), not after —
  // reads as "arriving together" rather than a second, separate beat.
  const BADGE_DELAY_OFFSET_MS = 220

  function stockDelay(index: number) {
    return STOCK_START_MS + index * STOCK_STAGGER_MS
  }
  function rowDelay(index: number) {
    return index * ROW_STAGGER_MS
  }
  function badgeDelay(index: number) {
    return rowDelay(index) + BADGE_DELAY_OFFSET_MS
  }

  const bodyEl = ref<HTMLElement | null>(null)
  const isRevealed = ref(false)
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      isRevealed.value = true
      return
    }
    if (typeof IntersectionObserver === 'undefined' || !bodyEl.value) {
      isRevealed.value = true
      return
    }
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !isRevealed.value) {
            isRevealed.value = true
            observer?.disconnect()
          }
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(bodyEl.value)
  })

  onUnmounted(() => observer?.disconnect())
</script>

<style scoped>
  .nx-store__head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 24px;
    margin-bottom: 40px;
    flex-wrap: wrap;
  }
  .nx-store__title {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    margin: 10px 0 0;
    max-width: 20ch;
  }

  .nx-store__body {
    display: flex;
    min-width: 720px;
  }

  .nx-store__sidebar {
    width: 180px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    padding: 20px 0;
    border-right: 1px solid var(--nx-line);
  }
  .nx-store__nav-item {
    padding: 10px 20px;
    font-size: 14px;
    font-weight: 600;
    color: var(--nx-mute);
    border-left: 2px solid transparent;
  }
  .nx-store__nav-item.is-active {
    color: var(--nx-ink);
    border-left-color: var(--nx-orange);
    background: var(--nx-tint);
  }

  .nx-store__main {
    flex: 1;
    min-width: 0;
    padding: 24px;
  }

  .nx-store__main-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
  }
  .nx-store__main-title {
    font-size: 20px;
    margin: 0;
  }
  .nx-store__week-chip {
    font-size: 13px;
    font-weight: 600;
    padding: 4px 12px;
    border-radius: 999px;
    background: var(--nx-tint);
    color: var(--nx-body);
  }

  .nx-store__kpis {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: var(--nx-line);
    border: 1px solid var(--nx-line);
    border-radius: 8px;
    overflow: hidden;
    margin-bottom: 24px;
  }
  .nx-store__kpi {
    background: var(--nx-surface);
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .nx-store__kpi strong {
    font-size: 22px;
    color: var(--nx-ink);
  }

  .nx-store__chart-card {
    border: 1px solid var(--nx-line);
    border-radius: 8px;
    padding: 16px;
    margin-bottom: 24px;
  }

  .nx-store__lower {
    display: grid;
    grid-template-columns: 1fr 1.3fr;
    gap: 20px;
  }

  .nx-store__panel {
    border: 1px solid var(--nx-line);
    border-radius: 8px;
    padding: 18px;
  }
  .nx-store__panel-title {
    margin: 0 0 14px;
    font-size: 15px;
  }

  .nx-store__stock-item + .nx-store__stock-item {
    margin-top: 14px;
  }
  .nx-store__stock-row {
    display: flex;
    justify-content: space-between;
    font-size: 14px;
    margin-bottom: 6px;
    color: var(--nx-ink);
  }
  .nx-store__progress {
    height: 6px;
    border-radius: 999px;
    background: var(--nx-tint);
    overflow: hidden;
  }
  .nx-store__progress span {
    display: block;
    height: 100%;
    background: var(--nx-ink);
    width: 0%;
    transition: width 500ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  .nx-store__progress span.is-low {
    background: var(--nx-orange);
  }

  .nx-store__table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
  }
  .nx-store__table th {
    text-align: left;
    font-family: var(--nx-font-mono);
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--nx-mute);
    font-weight: 500;
    padding-bottom: 10px;
  }
  .nx-store__table td {
    padding: 8px 0;
    border-top: 1px solid var(--nx-line);
    color: var(--nx-body);
  }
  .nx-store__row {
    opacity: 0;
    transform: translateX(-16px);
    transition:
      opacity 450ms cubic-bezier(0.16, 1, 0.3, 1),
      transform 450ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  .nx-store__row.is-shown {
    opacity: 1;
    transform: translateX(0);
  }
  .nx-store__status {
    display: inline-block;
    font-size: 12px;
    font-weight: 700;
    padding: 2px 10px;
    border-radius: 999px;
    transform: scale(0.4);
    opacity: 0;
    transition:
      transform 350ms cubic-bezier(0.34, 1.56, 0.64, 1),
      opacity 250ms ease;
  }
  .nx-store__status.is-shown {
    transform: scale(1);
    opacity: 1;
  }
  .nx-store__status.is-paid {
    color: var(--nx-orange);
    border: 1px solid var(--nx-orange);
  }
  .nx-store__status.is-kitchen {
    color: var(--nx-mute);
    border: 1px solid var(--nx-line);
  }

  .nx-store__features {
    margin-top: 32px;
    border-top: 1px solid var(--nx-line);
  }

  @media (max-width: 640px) {
    .nx-store__lower {
      grid-template-columns: 1fr;
    }
  }
</style>
