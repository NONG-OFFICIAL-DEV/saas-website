<template>
  <div class="nx-page">
    <NxNavbar />
    <main>
      <NxHero />
      <NxProductsIndex />
      <NxStoreShowcase />
      <NxMenuShowcase />
      <NxStudioShowcase />
      <NxWhySection />
      <NxHowItWorks />
      <NxFinalCta />
    </main>
    <NxFooter />
  </div>
</template>

<script setup lang="ts">
  // This page intentionally bypasses the shared marketing layout (no
  // AppNavbar/AppFooter/FloatingCtaDock) — it's a self-contained redesign
  // scoped to this route only. Every other route keeps the existing
  // shadcn-vue/dark design system untouched (see frontend/CLAUDE.md).
  definePageMeta({ layout: false })

  useHead({
    link: [
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap'
      }
    ]
  })

  useSeoMeta({
    title: 'Nexstack — Build smarter. Run better.',
    description:
      'Nexstack is a multi-product technology brand building digital tools for everyday business operations: Smart Store, Menu and Photo Studio.'
  })

  // Smooth-scrolling anchor links (#products, #store, #menu, #studio) is
  // scoped to this page only — toggled on/off instead of set globally in
  // nexstack.css, since that file has no selector that could target just
  // `html`/`:root` without leaking the behavior to every other route.
  onMounted(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
  })
  onUnmounted(() => {
    document.documentElement.style.scrollBehavior = ''
  })
</script>
