<template>
  <div class="nx-page">
    <NxNavbar cta-label="Start a project" cta-href="#inquiry" />
    <main>
      <NxSolutionsHero />
      <NxServicesOverview />

      <NxServiceDetail
        v-for="service in services"
        :key="service.id"
        :id="service.id"
        :number="service.number"
        :name="service.name"
        :paragraph="service.detailParagraph"
        :sub-services="service.subServices"
        :layout="service.layout"
      >
        <template #preview>
          <component :is="previewComponents[service.id]" />
        </template>
      </NxServiceDetail>

      <NxProcessSection />
      <NxTechExpertise />
      <NxSelectedProjects />
      <NxFaqSection />
      <NxInquirySection />
    </main>
    <NxFooter />
  </div>
</template>

<script setup lang="ts">
  // This page intentionally bypasses the shared marketing layout (no
  // AppNavbar/AppFooter/FloatingCtaDock) and replaces the previous
  // CMS-driven "business type" Solutions hub entirely — it's a
  // self-contained agency/services page scoped to this route only. Every
  // other route keeps the existing shadcn-vue/dark design system and CMS
  // content untouched (see frontend/CLAUDE.md).
  definePageMeta({ layout: false })

  import { services } from '~/config/services'
  // Explicit imports — these components are only ever referenced here via
  // dynamic `<component :is>`, so Nuxt's template-syntax auto-import
  // (which only detects literal `<NxWebPreview>`-style tags) never picks
  // them up; resolveComponent() would also fail since auto-imported
  // components aren't registered on Vue's global runtime component registry.
  import NxWebPreview from '~/components/nexstack/NxWebPreview.vue'
  import NxSoftwarePreview from '~/components/nexstack/NxSoftwarePreview.vue'
  import NxMobilePreview from '~/components/nexstack/NxMobilePreview.vue'
  import NxDesignPreview from '~/components/nexstack/NxDesignPreview.vue'
  import NxCloudPreview from '~/components/nexstack/NxCloudPreview.vue'
  import NxApiPreview from '~/components/nexstack/NxApiPreview.vue'

  const previewComponents = {
    web: NxWebPreview,
    software: NxSoftwarePreview,
    mobile: NxMobilePreview,
    design: NxDesignPreview,
    cloud: NxCloudPreview,
    api: NxApiPreview
  }

  useHead({
    link: [
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap'
      }
    ]
  })

  useSeoMeta({
    title: 'Nexstack Solutions — Design it. Build it. Ship it.',
    description:
      'Nexstack is a digital agency and development studio: websites, software, mobile apps, product design, cloud/DevOps and API integration, from concept to deployment.'
  })

  // Smooth-scrolling anchor links (#web, #services, #inquiry, ...) is
  // scoped to this page only — see pages/index.vue for the same pattern.
  onMounted(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
  })
  onUnmounted(() => {
    document.documentElement.style.scrollBehavior = ''
  })
</script>
