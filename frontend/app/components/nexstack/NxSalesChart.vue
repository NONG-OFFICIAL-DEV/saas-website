<template>
  <svg
    class="nx-sales-chart"
    viewBox="0 0 560 220"
    preserveAspectRatio="xMidYMid meet"
    role="img"
    :aria-label="ariaLabel"
  >
    <line
      v-for="g in 4"
      :key="g"
      :x1="0"
      :x2="560"
      :y1="20 + (g - 1) * 44"
      :y2="20 + (g - 1) * 44"
      class="nx-sales-chart__grid"
    />
    <g v-for="(point, index) in data" :key="point.label">
      <rect
        :x="index * barSlot + barSlot / 2 - barWidth / 2"
        :y="196 - scaledHeight(point.value)"
        :width="barWidth"
        :height="scaledHeight(point.value)"
        rx="4"
        :class="point.value === max ? 'nx-sales-chart__bar--peak' : 'nx-sales-chart__bar'"
      />
      <text :x="index * barSlot + barSlot / 2" y="214" class="nx-sales-chart__label">
        {{ point.label }}
      </text>
    </g>
  </svg>
</template>

<script setup lang="ts">
  import { computed } from 'vue'

  const props = withDefaults(
    defineProps<{
      data?: Array<{ label: string; value: number }>
      ariaLabel?: string
    }>(),
    {
      data: () => [
        { label: 'Mon', value: 420 },
        { label: 'Tue', value: 480 },
        { label: 'Wed', value: 390 },
        { label: 'Thu', value: 510 },
        { label: 'Fri', value: 610 },
        { label: 'Sat', value: 740 },
        { label: 'Sun', value: 560 }
      ],
      ariaLabel: 'Example weekly revenue chart, Monday through Sunday, Saturday highest'
    }
  )

  const barSlot = 80
  const barWidth = 34
  const chartTop = 168

  const max = computed(() => Math.max(...props.data.map((d) => d.value)))

  function scaledHeight(value: number) {
    return (value / max.value) * chartTop
  }
</script>

<style scoped>
  .nx-sales-chart {
    width: 100%;
    height: auto;
    display: block;
  }
  .nx-sales-chart__grid {
    stroke: var(--nx-line);
    stroke-width: 1;
  }
  .nx-sales-chart__bar {
    fill: var(--nx-ink);
  }
  .nx-sales-chart__bar--peak {
    fill: var(--nx-orange);
  }
  .nx-sales-chart__label {
    fill: var(--nx-mute);
    font-family: var(--nx-font-mono);
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    text-anchor: middle;
  }
</style>
