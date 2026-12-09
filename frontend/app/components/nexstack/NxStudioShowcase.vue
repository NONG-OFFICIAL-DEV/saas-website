<template>
  <section id="studio" class="nx-section nx-studio">
    <div class="nx-container">
      <div class="nx-studio__head nx-reveal">
        <span class="nx-mono nx-mono--accent">{{ t('home.studio_showcase.eyebrow') }}</span>
        <h2 class="nx-studio__title">
          <span>{{ t('home.studio_showcase.title_line1') }}</span>
          <span>{{ t('home.studio_showcase.title_line2') }}</span>
          <span>{{ t('home.studio_showcase.title_line3') }}</span>
        </h2>
      </div>

      <div class="nx-studio__grid-layout">
        <div ref="frameEl" class="nx-studio__frame nx-reveal">
          <p class="nx-mono nx-studio__frame-title">{{ t('home.studio_showcase.schedule_title') }}</p>
          <div class="nx-scroll-x">
            <div class="nx-studio__table">
              <div class="nx-studio__row nx-studio__row--head">
                <span class="nx-studio__time-col" aria-hidden="true" />
                <span v-for="day in days" :key="day.key" class="nx-mono">{{ day.label }}</span>
              </div>
              <div v-for="(time, timeIndex) in times" :key="time" class="nx-studio__row">
                <span class="nx-mono nx-studio__time-col">{{ time }}</span>
                <span
                  v-for="(day, dayIndex) in days"
                  :key="day.key + time"
                  class="nx-studio__slot"
                  :class="[slotClass(day.key, time), { 'is-shown': isRevealed }]"
                  :style="{ transitionDelay: slotDelay(timeIndex, dayIndex) + 'ms' }"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="nx-studio__side nx-reveal">
          <div class="nx-studio__client-card">
            <span class="nx-studio__client-avatar" aria-hidden="true" />
            <div>
              <strong>{{ t('home.studio_showcase.client_name') }}</strong>
              <p class="nx-mono">{{ t('home.studio_showcase.client_meta') }}</p>
            </div>
          </div>

          <p class="nx-studio__lead">
            {{ t('home.studio_showcase.lead') }}
          </p>

          <NxFeatureList
            :items="[
              { title: t('home.studio_showcase.feature_1') },
              { title: t('home.studio_showcase.feature_2') },
              { title: t('home.studio_showcase.feature_3') }
            ]"
          />

          <a href="#studio" class="nx-link nx-studio__explore"
            >{{ t('home.studio_showcase.explore') }} <NxArrowIcon
          /></a>

          <p class="nx-mono nx-studio__note">
            {{ t('home.studio_showcase.note') }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()

  const days = [
    { key: 'mon', label: t('home.studio_showcase.day_mon') },
    { key: 'tue', label: t('home.studio_showcase.day_tue') },
    { key: 'wed', label: t('home.studio_showcase.day_wed') },
    { key: 'thu', label: t('home.studio_showcase.day_thu') },
    { key: 'fri', label: t('home.studio_showcase.day_fri') }
  ]
  const times = ['09:00', '11:00', '14:00']

  const schedule: Record<string, 'free' | 'booked' | 'new'> = {
    'mon-09:00': 'booked',
    'mon-11:00': 'free',
    'mon-14:00': 'booked',
    'tue-09:00': 'free',
    'tue-11:00': 'booked',
    'tue-14:00': 'new',
    'wed-09:00': 'booked',
    'wed-11:00': 'booked',
    'wed-14:00': 'free',
    'thu-09:00': 'free',
    'thu-11:00': 'free',
    'thu-14:00': 'booked',
    'fri-09:00': 'booked',
    'fri-11:00': 'free',
    'fri-14:00': 'free'
  }

  function slotClass(dayKey: string, time: string) {
    const status = schedule[`${dayKey}-${time}`] ?? 'free'
    return `is-${status}`
  }

  const SLOT_STAGGER_MS = 35

  function slotDelay(timeIndex: number, dayIndex: number) {
    return (timeIndex * days.length + dayIndex) * SLOT_STAGGER_MS
  }

  const frameEl = ref<HTMLElement | null>(null)
  const isRevealed = ref(false)
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      isRevealed.value = true
      return
    }
    if (typeof IntersectionObserver === 'undefined' || !frameEl.value) {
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
    observer.observe(frameEl.value)
  })

  onUnmounted(() => observer?.disconnect())
</script>

<style scoped>
  .nx-studio__head {
    margin-bottom: 48px;
  }
  .nx-studio__title {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    line-height: 1.1;
    margin: 10px 0 0;
  }
  .nx-studio__title span {
    display: block;
  }

  .nx-studio__grid-layout {
    display: grid;
    grid-template-columns: 1.4fr 1fr;
    gap: 40px;
    align-items: start;
  }

  .nx-studio__frame {
    border: 1.5px solid var(--nx-ink);
    border-radius: 22px;
    padding: 24px;
    /* Grid items default to min-width: auto — without this, the schedule
       table's own min-width forces this whole grid track wider than the
       viewport instead of just scrolling inside its own nx-scroll-x. */
    min-width: 0;
  }
  .nx-studio__frame-title {
    margin: 0 0 16px;
  }

  .nx-studio__table {
    min-width: 480px;
  }
  .nx-studio__row {
    display: grid;
    grid-template-columns: 56px repeat(5, 1fr);
    gap: 8px;
    align-items: center;
  }
  .nx-studio__row + .nx-studio__row {
    margin-top: 8px;
  }
  .nx-studio__row--head span {
    text-align: center;
  }
  .nx-studio__time-col {
    font-size: 11px;
    color: var(--nx-mute);
  }
  .nx-studio__slot {
    display: block;
    height: 38px;
    border-radius: 8px;
    border: 1px solid var(--nx-line);
    background: transparent;
  }
  /* Only booked/new slots are real "bookings" that pop in — a free slot is
     just an empty outline, always there, nothing to reveal. */
  .nx-studio__slot.is-booked,
  .nx-studio__slot.is-new {
    transform: scale(0.5);
    opacity: 0;
    transition:
      transform 420ms cubic-bezier(0.34, 1.56, 0.64, 1),
      opacity 250ms ease,
      background-color 420ms ease,
      border-color 420ms ease;
  }
  .nx-studio__slot.is-booked.is-shown,
  .nx-studio__slot.is-new.is-shown {
    transform: scale(1);
    opacity: 1;
  }
  .nx-studio__slot.is-booked {
    background: var(--nx-tint);
    border-color: var(--nx-tint);
  }
  .nx-studio__slot.is-new {
    position: relative;
    background: color-mix(in srgb, var(--nx-orange) 12%, transparent);
    border: 1.5px solid var(--nx-orange);
  }
  /* A soft ring pulse marking it as the newest booking — fires in bursts
     with a rest between, not a nonstop pulse. */
  .nx-studio__slot.is-new.is-shown::after {
    content: '';
    position: absolute;
    inset: -1.5px;
    border-radius: 9px;
    border: 1.5px solid var(--nx-orange);
    opacity: 0;
    animation: nx-booking-pulse 3.5s ease-out infinite;
    animation-delay: 1s;
  }

  @keyframes nx-booking-pulse {
    0% {
      transform: scale(1);
      opacity: 0.6;
    }
    30% {
      transform: scale(1.25);
      opacity: 0;
    }
    100% {
      transform: scale(1.25);
      opacity: 0;
    }
  }

  .nx-studio__side {
    display: flex;
    flex-direction: column;
  }

  .nx-studio__client-card {
    display: flex;
    align-items: center;
    gap: 14px;
    border: 1px solid var(--nx-line);
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 24px;
    background: var(--nx-surface);
  }
  .nx-studio__client-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--nx-tint);
    flex-shrink: 0;
  }
  .nx-studio__client-card strong {
    color: var(--nx-ink);
  }

  .nx-studio__lead {
    margin: 0 0 24px;
  }

  .nx-studio__explore {
    margin-top: 24px;
    display: inline-flex;
    align-self: flex-start;
  }

  .nx-studio__note {
    margin-top: 32px;
  }

  @media (max-width: 860px) {
    .nx-studio__grid-layout {
      grid-template-columns: 1fr;
    }
  }
</style>
