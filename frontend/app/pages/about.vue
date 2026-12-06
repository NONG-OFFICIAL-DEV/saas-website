<template>
  <div class="nx-page">
    <NxNavbar />
    <main>
      <NxAboutHero />
      <NxAboutServices />
      <NxAboutApproach />
      <NxAboutCta />
    </main>
    <NxFooter />
  </div>
</template>

<script setup lang="ts">
  // Self-contained redesign, same pattern as pages/index.vue and
  // pages/solutions/index.vue — bypasses the shared marketing layout and
  // replaces the previous CMS-driven About page entirely (see
  // app/components/nexstack/README.md for what that page used to be).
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
    title: 'About Nexstack — A developer who turns ideas into digital experiences.',
    description:
      'Nexstack is an independent freelance brand focused on building modern websites, applications, and digital solutions that help businesses grow.'
  })

  onMounted(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
  })
  onUnmounted(() => {
    document.documentElement.style.scrollBehavior = ''
  })
</script>
