<template>
  <span ref="el" class="nx-count-up">{{ formatted }}</span>
</template>

<script setup lang="ts">
  const props = withDefaults(
    defineProps<{
      value: number
      prefix?: string
      decimals?: number
      duration?: number
    }>(),
    {
      prefix: '',
      decimals: 0,
      duration: 1400
    }
  )

  const el = ref<HTMLElement | null>(null)
  const display = ref(0)
  let started = false
  let observer: IntersectionObserver | null = null

  const formatted = computed(() => {
    const fixed = display.value.toFixed(props.decimals)
    const [intPart, decPart] = fixed.split('.')
    const withCommas = (intPart ?? '0').replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    return props.prefix + withCommas + (decPart ? `.${decPart}` : '')
  })

  function easeOutCubic(t: number) {
    return 1 - Math.pow(1 - t, 3)
  }

  function run() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      display.value = props.value
      return
    }

    const start = performance.now()
    function tick(now: number) {
      const t = Math.min((now - start) / props.duration, 1)
      display.value = props.value * easeOutCubic(t)
      if (t < 1) requestAnimationFrame(tick)
      else display.value = props.value
    }
    requestAnimationFrame(tick)
  }

  onMounted(() => {
    if (typeof IntersectionObserver === 'undefined' || !el.value) {
      run()
      return
    }
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !started) {
            started = true
            run()
            observer?.disconnect()
          }
        }
      },
      { threshold: 0.4 }
    )
    observer.observe(el.value)
  })

  onUnmounted(() => observer?.disconnect())
</script>

<style scoped>
  /* Tabular numerals keep each digit the same width, so the surrounding
     layout (and the $/decimal suffix) doesn't jitter while counting. */
  .nx-count-up {
    font-variant-numeric: tabular-nums;
    display: inline-block;
  }
</style>
