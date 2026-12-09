<template>
  <div class="nx-page">
    <NxNavbar />
    <main>
      <NxContactHero />
      <NxContactSection />
      <NxTelegramBand />
      <NxFaqAccordion />
    </main>
    <NxFooter />
  </div>
</template>

<script setup lang="ts">
  // Self-contained redesign, same pattern as the other Nexstack pages —
  // bypasses the shared marketing layout and replaces the previous
  // contact page entirely (mailto-only form) with a real inquiry form
  // backed by server/api/contact.post.ts. See
  // app/components/nexstack/README.md for setup + deviations.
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

  useSeoMeta({
    title: () => t('contact.seo_title'),
    description: () => t('contact.seo_description')
  })

  onMounted(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
  })
  onUnmounted(() => {
    document.documentElement.style.scrollBehavior = ''
  })
</script>

