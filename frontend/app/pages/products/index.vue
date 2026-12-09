<template>
  <div class="nx-page">
    <NxNavbar />
    <main>
      <NxProductsHero />
      <NxProductDirectory />
      <NxFeaturedProducts />
      <NxProductEcosystem />
      <NxPrincipleColumns />
      <NxCustomSolutionsCta />
    </main>
    <NxFooter />
  </div>
</template>

<script setup lang="ts">
  // Self-contained redesign, same pattern as the other Nexstack pages —
  // bypasses the shared marketing layout and replaces the previous
  // CMS-driven "All Products" hub entirely (see
  // app/components/nexstack/README.md for what that page used to be).
  // Individual product detail pages (pages/products/[slug].vue) were
  // removed — every product links back to its own section on the Home
  // page instead.
  definePageMeta({ layout: false })

  const { t } = useI18n()

  useHead({
    link: [
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&family=Kantumruy+Pro:wght@400;500;600;700&display=swap'
      }
    ]
  })

  useSeoMeta({
    title: () => t('products.seo.title'),
    description: () => t('products.seo.description')
  })

  onMounted(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
  })
  onUnmounted(() => {
    document.documentElement.style.scrollBehavior = ''
  })
</script>
