<template>
  <section class="nx-section nx-selected-projects">
    <div class="nx-container">
      <div class="nx-reveal">
        <span class="nx-mono nx-mono--accent">Selected projects</span>
        <h2 class="nx-selected-projects__title">Work we are proud to ship.</h2>
      </div>

      <div class="nx-reveal">
        <NxProjectRow
          title="Smart Store"
          :chips="['Nexstack product', 'Software', 'POS']"
          href="/products/nexstack-pos"
        >
          <template #preview>
            <NxBrowserFrame>
              <div class="nx-selected-projects__kpis">
                <div class="nx-selected-projects__kpi">
                  <span class="nx-mono">Revenue</span>
                  <strong>[AMOUNT]</strong>
                </div>
                <div class="nx-selected-projects__kpi">
                  <span class="nx-mono">Orders</span>
                  <strong>[COUNT]</strong>
                </div>
                <div class="nx-selected-projects__kpi">
                  <span class="nx-mono">Low stock</span>
                  <strong>[COUNT]</strong>
                </div>
              </div>
            </NxBrowserFrame>
          </template>
        </NxProjectRow>

        <NxProjectRow
          title="Menu"
          :chips="['Nexstack product', 'Web', 'QR system']"
          href="#menu"
          reverse
        >
          <template #preview>
            <div class="nx-selected-projects__menu">
              <NxPhoneFrame class="nx-selected-projects__menu-phone">
                <p class="nx-mono">[CAFÉ NAME]</p>
                <div class="nx-selected-projects__menu-row">
                  <span class="nx-selected-projects__menu-thumb" />
                  <span>[Item name] · [PRICE]</span>
                </div>
                <div class="nx-selected-projects__menu-row">
                  <span class="nx-selected-projects__menu-thumb" />
                  <span>[Item name] · [PRICE]</span>
                </div>
              </NxPhoneFrame>
              <div class="nx-selected-projects__editor">
                <p class="nx-mono">Editor</p>
                <span class="nx-selected-projects__editor-chip">Live in 1 second</span>
              </div>
            </div>
          </template>
        </NxProjectRow>

        <NxProjectRow
          title="Photo Studio"
          :chips="['Nexstack product', 'Booking', 'Design']"
          href="/products/studio-management"
        >
          <template #preview>
            <div class="nx-selected-projects__cal">
              <div
                v-for="day in ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']"
                :key="day"
                class="nx-selected-projects__cal-day"
              >
                <span class="nx-mono">{{ day }}</span>
                <span
                  class="nx-selected-projects__cal-slot"
                  :class="{ 'is-booked': day === 'Wed' }"
                />
                <span class="nx-selected-projects__cal-slot" />
              </div>
            </div>
          </template>
        </NxProjectRow>

        <NxProjectRow placeholder />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
  .nx-selected-projects__title {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    margin: 10px 0 40px;
  }

  .nx-selected-projects__kpis {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
  }
  .nx-selected-projects__kpi {
    padding: 20px;
    border-left: 1px solid var(--nx-line);
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .nx-selected-projects__kpi:first-child {
    border-left: none;
  }
  .nx-selected-projects__kpi strong {
    font-size: 20px;
    color: var(--nx-ink);
  }

  .nx-selected-projects__menu {
    position: relative;
  }
  .nx-selected-projects__menu-phone {
    max-width: 240px;
  }
  .nx-selected-projects__menu-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 0;
    border-top: 1px solid var(--nx-line);
    font-size: 13px;
    color: var(--nx-body);
  }
  .nx-selected-projects__menu-row:first-of-type {
    border-top: none;
  }
  .nx-selected-projects__menu-thumb {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    background: var(--nx-tint);
    flex-shrink: 0;
  }
  .nx-selected-projects__editor {
    position: absolute;
    top: -14px;
    right: -14px;
    background: var(--nx-surface);
    border: 1.5px solid var(--nx-ink);
    border-radius: 12px;
    padding: 10px 12px;
  }
  .nx-selected-projects__editor-chip {
    display: inline-block;
    margin-top: 6px;
    font-size: 11px;
    font-weight: 700;
    color: var(--nx-orange);
    border: 1px solid var(--nx-orange);
    border-radius: 6px;
    padding: 2px 8px;
  }

  .nx-selected-projects__cal {
    display: flex;
    gap: 2px;
  }
  .nx-selected-projects__cal-day {
    flex: 1;
    min-width: 64px;
    padding: 14px 8px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    border-left: 1px solid var(--nx-line);
  }
  .nx-selected-projects__cal-day:first-child {
    border-left: none;
  }
  .nx-selected-projects__cal-slot {
    display: block;
    height: 18px;
    border-radius: 6px;
    background: var(--nx-tint);
  }
  .nx-selected-projects__cal-slot.is-booked {
    background: var(--nx-orange);
    opacity: 0.6;
  }

  @media (max-width: 640px) {
    .nx-selected-projects__editor {
      position: static;
      margin-top: 12px;
    }
  }
</style>
