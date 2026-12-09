<template>
  <NxBrowserFrame>
    <div class="nx-software-preview">
      <aside class="nx-software-preview__sidebar" :aria-label="t('solutions.preview.software_nav_aria')">
        <span
          v-for="item in navItems"
          :key="item.key"
          class="nx-software-preview__nav-item"
          :class="{ 'is-active': item.key === 'crm' }"
          >{{ item.acronym ? item.label : t(item.label) }}</span
        >
      </aside>

      <div class="nx-software-preview__main">
        <div class="nx-software-preview__pipeline">
          <div v-for="col in pipeline" :key="col.titleKey" class="nx-software-preview__column">
            <p class="nx-mono">{{ t(col.titleKey) }}</p>
            <div v-for="n in col.count" :key="n" class="nx-software-preview__card" />
          </div>
        </div>

        <div class="nx-software-preview__automation">
          <p class="nx-mono nx-software-preview__automation-label">{{ t('solutions.preview.automation_label') }}</p>
          <div class="nx-software-preview__chain">
            <span class="nx-software-preview__chain-step">{{ t('solutions.preview.new_booking') }}</span>
            <span class="nx-software-preview__chain-arrow">→</span>
            <span class="nx-software-preview__chain-step">{{ t('solutions.preview.send_confirmation') }}</span>
            <span class="nx-software-preview__chain-arrow">→</span>
            <span class="nx-software-preview__chain-step nx-software-preview__chain-step--accent"
              >{{ t('solutions.preview.update_crm') }}</span
            >
          </div>
        </div>
      </div>
    </div>
  </NxBrowserFrame>
</template>

<script setup lang="ts">
  const { t } = useI18n()

  // CRM/ERP/POS are universal acronyms, left untranslated; the rest are
  // real UI labels.
  const navItems = [
    { key: 'crm', label: 'CRM', acronym: true },
    { key: 'erp', label: 'ERP', acronym: true },
    { key: 'pos', label: 'POS', acronym: true },
    { key: 'bookings', label: 'solutions.preview.nav_bookings' },
    { key: 'automations', label: 'solutions.preview.nav_automations' }
  ]
  const pipeline = [
    { titleKey: 'solutions.preview.pipeline_lead', count: 2 },
    { titleKey: 'solutions.preview.pipeline_proposal', count: 1 },
    { titleKey: 'solutions.preview.pipeline_won', count: 1 }
  ]
</script>

<style scoped>
  .nx-software-preview {
    display: flex;
    min-width: 640px;
  }

  .nx-software-preview__sidebar {
    width: 150px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    padding: 18px 0;
    border-right: 1px solid var(--nx-line);
  }
  .nx-software-preview__nav-item {
    padding: 9px 18px;
    font-size: 13px;
    font-weight: 600;
    color: var(--nx-mute);
    border-left: 2px solid transparent;
  }
  .nx-software-preview__nav-item.is-active {
    color: var(--nx-ink);
    border-left-color: var(--nx-orange);
    background: var(--nx-tint);
  }

  .nx-software-preview__main {
    flex: 1;
    min-width: 0;
    padding: 20px;
  }

  .nx-software-preview__pipeline {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-bottom: 20px;
  }
  .nx-software-preview__column {
    border: 1px solid var(--nx-line);
    border-radius: 8px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .nx-software-preview__card {
    height: 28px;
    border-radius: 6px;
    background: var(--nx-tint);
  }

  .nx-software-preview__automation {
    border: 1px solid var(--nx-line);
    border-radius: 8px;
    padding: 14px;
  }
  .nx-software-preview__automation-label {
    margin: 0 0 10px;
  }
  .nx-software-preview__chain {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    font-size: 13px;
  }
  .nx-software-preview__chain-step {
    padding: 6px 10px;
    border: 1px solid var(--nx-line);
    border-radius: 6px;
    color: var(--nx-ink);
  }
  .nx-software-preview__chain-step--accent {
    border-color: var(--nx-orange);
    color: var(--nx-orange);
  }
  .nx-software-preview__chain-arrow {
    color: var(--nx-mute);
  }
</style>
