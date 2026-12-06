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
  // `pages/products/[slug].vue` (individual product detail pages) is
  // untouched — this only replaces the index/listing page.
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
    title: 'Nexstack Products — Digital tools for the way businesses work.',
    description:
      'Explore Nexstack’s growing collection of thoughtfully designed software products, built to simplify operations and help businesses move forward.'
  })

  onMounted(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
  })
  onUnmounted(() => {
    document.documentElement.style.scrollBehavior = ''
  })
</script>
