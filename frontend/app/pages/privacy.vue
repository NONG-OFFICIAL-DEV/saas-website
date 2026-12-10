<template>
  <div class="nx-page nx-legal-page">
    <NxNavbar />

    <main>
      <section class="nx-section nx-legal">
        <div class="nx-container nx-legal__grid">
          <aside class="nx-legal__toc">
            <a :href="localePath('/')" class="nx-legal__back">
              <NxArrowIcon class="nx-legal__back-icon" />
              {{ t('legal.back_to_home') }}
            </a>
            <p class="nx-mono nx-mono--accent nx-legal__toc-label">{{ t('legal.on_this_page') }}</p>
            <ol class="nx-legal__toc-list">
              <li v-for="(section, i) in privacySections" :key="i">
                <a :href="`#privacy-${i}`">{{ t(section.title) }}</a>
              </li>
            </ol>
          </aside>

          <div class="nx-legal__content">
            <p class="nx-mono nx-mono--accent">{{ t('common.privacy_policy') }}</p>
            <h1 class="nx-legal__title">{{ t('common.privacy_policy') }}</h1>
            <p class="nx-mono nx-legal__date">
              {{ t('legal.last_updated') }}: {{ t('legal.privacy.updated') }}
            </p>

            <div class="nx-legal__body">
              <div
                v-for="(section, i) in privacySections"
                :id="`privacy-${i}`"
                :key="i"
                class="nx-legal__item"
              >
                <h2>{{ i + 1 }}. {{ t(section.title) }}</h2>
                <p v-for="(para, j) in section.paragraphs" :key="j">{{ t(para) }}</p>

                <ul v-if="section.bullets" class="nx-legal__bullets">
                  <li v-for="(b, k) in section.bullets" :key="k">{{ t(b) }}</li>
                </ul>
              </div>
            </div>

            <div class="nx-legal__footer">
              <p>
                {{ t('legal.questions') }}
                <a href="https://t.me/Nong_Phloeut" target="_blank" rel="noopener" class="nx-link">
                  support@nextstack.app
                </a>
              </p>
              <a :href="localePath('/terms')" class="nx-link">{{ t('button.view_terms_of_service') }} <NxArrowIcon /></a>
            </div>
          </div>
        </div>
      </section>
    </main>

    <NxFooter />
  </div>
</template>

<script setup lang="ts">
  definePageMeta({ layout: false })

  useHead({
    link: [
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&family=Kantumruy+Pro:wght@400;500;600;700&display=swap'
      }
    ]
  })

  const { t } = useI18n()
  const localePath = useLocalePath()

  useSeoMeta({
    title: 'Privacy Policy — Nexstack',
    description: 'How Nexstack collects, uses, and protects your information.'
  })

  const privacySections = [
    {
      title: 'legal.privacy.s1.title',
      paragraphs: ['legal.privacy.s1.p1']
    },
    {
      title: 'legal.privacy.s2.title',
      paragraphs: ['legal.privacy.s2.p1'],
      bullets: [
        'legal.privacy.s2.b1',
        'legal.privacy.s2.b2',
        'legal.privacy.s2.b3',
        'legal.privacy.s2.b4'
      ]
    },
    {
      title: 'legal.privacy.s3.title',
      paragraphs: ['legal.privacy.s3.p1', 'legal.privacy.s3.p2']
    },
    {
      title: 'legal.privacy.s4.title',
      paragraphs: ['legal.privacy.s4.p1']
    },
    {
      title: 'legal.privacy.s5.title',
      paragraphs: ['legal.privacy.s5.p1', 'legal.privacy.s5.p2']
    },
    {
      title: 'legal.privacy.s6.title',
      paragraphs: ['legal.privacy.s6.p1']
    },
    {
      title: 'legal.privacy.s7.title',
      paragraphs: ['legal.privacy.s7.p1']
    }
  ]
</script>

<style scoped>
  .nx-legal {
    padding-top: 56px;
    border-top: none;
  }

  .nx-legal__grid {
    display: grid;
    grid-template-columns: 0.8fr 1.8fr;
    gap: 64px;
    align-items: start;
  }

  .nx-legal__toc {
    position: sticky;
    top: 96px;
  }
  .nx-legal__back {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 40px;
    font-weight: 600;
    color: var(--nx-ink);
    text-decoration: none;
  }
  .nx-legal__back-icon {
    transform: rotate(180deg);
  }
  .nx-legal__toc-label {
    margin: 0 0 16px;
  }
  .nx-legal__toc-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
    border-left: 1px solid var(--nx-line);
  }
  .nx-legal__toc-list a {
    display: block;
    padding: 2px 0 2px 16px;
    font-size: 14px;
    color: var(--nx-mute);
    text-decoration: none;
    transition: color 200ms ease;
  }
  .nx-legal__toc-list a:hover {
    color: var(--nx-orange);
  }

  .nx-legal__title {
    font-size: clamp(2rem, 5vw, 3.5rem);
    margin: 10px 0 12px;
  }
  .nx-legal__date {
    margin: 0 0 56px;
  }

  .nx-legal__item {
    padding: 32px 0;
    border-top: 1px solid var(--nx-line);
    scroll-margin-top: 96px;
  }
  .nx-legal__item:first-child {
    border-top: none;
    padding-top: 0;
  }
  .nx-legal__item h2 {
    font-size: 22px;
    margin: 0 0 14px;
  }
  .nx-legal__item p {
    margin: 0 0 12px;
    max-width: 68ch;
  }
  .nx-legal__item p:last-child {
    margin-bottom: 0;
  }

  .nx-legal__bullets {
    margin: 12px 0 0;
    padding-left: 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .nx-legal__bullets li {
    max-width: 64ch;
  }

  .nx-legal__footer {
    margin-top: 56px;
    padding-top: 32px;
    border-top: 1px solid var(--nx-line);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .nx-legal__footer p {
    margin: 0;
    color: var(--nx-mute);
  }

  @media (max-width: 860px) {
    .nx-legal__grid {
      grid-template-columns: 1fr;
      gap: 32px;
    }
    .nx-legal__toc {
      position: static;
    }
  }
</style>
