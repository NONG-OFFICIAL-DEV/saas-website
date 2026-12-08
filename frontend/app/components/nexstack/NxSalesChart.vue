<template>
  <svg
    ref="el"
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
    <g v-for="(point, index) in bars" :key="point.label">
      <rect
        :x="index * barSlot + barSlot / 2 - barWidth / 2"
        :y="196 - scaledHeight(point.value)"
        :width="barWidth"
        :height="scaledHeight(point.value)"
        rx="4"
        class="nx-sales-chart__bar"
        :class="{ 'nx-sales-chart__bar--peak': point.isPeak, 'is-grown': isVisible }"
        :style="barStyle(point)"
      />
      <text
        :x="index * barSlot + barSlot / 2"
        :y="188 - scaledHeight(point.value)"
        class="nx-sales-chart__value"
        :class="{ 'is-shown': isVisible }"
        :style="labelStyle(point)"
      >
        ${{ point.value }}
      </text>
      <text :x="index * barSlot + barSlot / 2" y="214" class="nx-sales-chart__label">
        {{ point.label }}
      </text>
    </g>
  </svg>
</template>

<script setup lang="ts">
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

  const BAR_GROW_MS = 600
  const BAR_STAGGER_MS = 110
  // The label starts fading in a little before the bar finishes growing —
  // feels snappier than waiting for the full grow to complete first.
  const LABEL_LEAD_MS = 150

  const max = computed(() => Math.max(...props.data.map((d) => d.value)))

  function scaledHeight(value: number) {
    return (value / max.value) * chartTop
  }

  // The peak (terracotta) bar always reveals LAST, regardless of where it
  // sits left-to-right — every other bar reveals in its normal order first.
  const bars = computed(() => {
    const peakValue = max.value
    const nonPeakCount = props.data.filter((d) => d.value !== peakValue).length
    let nonPeakSeen = 0
    return props.data.map((point) => {
      const isPeak = point.value === peakValue
      const revealOrder = isPeak ? nonPeakCount : nonPeakSeen++
      return { ...point, isPeak, revealOrder }
    })
  })

  function barDelay(point: { revealOrder: number }) {
    return point.revealOrder * BAR_STAGGER_MS
  }

  function barStyle(point: { revealOrder: number }) {
    return {
      transitionDelay: `${barDelay(point)}ms`
    }
  }

  function labelStyle(point: { revealOrder: number }) {
    return {
      transitionDelay: `${barDelay(point) + BAR_GROW_MS - LABEL_LEAD_MS}ms`
    }
  }

  const el = ref<SVGSVGElement | null>(null)
  const isVisible = ref(false)
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      isVisible.value = true
      return
    }
    if (typeof IntersectionObserver === 'undefined' || !el.value) {
      isVisible.value = true
      return
    }
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !isVisible.value) {
            isVisible.value = true
            observer?.disconnect()
          }
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el.value)
  })

  onUnmounted(() => observer?.disconnect())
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
    transform-box: fill-box;
    transform-origin: bottom;
    transform: scaleY(0);
    transition: transform 600ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  .nx-sales-chart__bar.is-grown {
    transform: scaleY(1);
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
  .nx-sales-chart__value {
    fill: var(--nx-ink);
    font-family: var(--nx-font-mono);
    font-weight: 500;
    font-size: 12px;
    text-anchor: middle;
    opacity: 0;
    transform: translateY(6px);
    transition:
      opacity 300ms ease,
      transform 300ms ease;
  }
  .nx-sales-chart__value.is-shown {
    opacity: 1;
    transform: translateY(0);
  }

  @media (prefers-reduced-motion: reduce) {
    .nx-sales-chart__bar,
    .nx-sales-chart__value {
      transition: none;
      transform: none;
      opacity: 1;
    }
  }
</style>
