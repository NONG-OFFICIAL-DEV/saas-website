<template>
  <section class="nx-section nx-tech-expertise">
    <div class="nx-container">
      <div class="nx-tech-expertise__head nx-reveal">
        <div>
          <span class="nx-mono nx-mono--accent">{{ t('solutions.tech.eyebrow') }}</span>
          <h2 class="nx-tech-expertise__title">{{ t('solutions.tech.title') }}</h2>
        </div>
        <p class="nx-tech-expertise__side">{{ t('solutions.tech.side') }}</p>
      </div>

      <div class="nx-reveal">
        <NxTechRow
          v-for="row in rows"
          :key="row.category"
          :category="row.category"
          :items="row.items"
        />
      </div>

      <p class="nx-mono nx-tech-expertise__note">
        {{ t('solutions.tech.note') }}
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { computed } from 'vue'

  const { t } = useI18n()

  const rows = computed(() => [
    {
      category: t('solutions.tech.cat_frontend'),
      items: ['React', 'Next.js', 'Vue', 'TypeScript', 'Tailwind CSS']
    },
    {
      category: t('solutions.tech.cat_backend'),
      items: ['Node.js', 'Laravel', 'Python', 'REST', 'GraphQL']
    },
    {
      category: t('solutions.tech.cat_mobile'),
      items: ['Swift', 'Kotlin', 'Flutter', 'React Native']
    },
    {
      category: t('solutions.tech.cat_data'),
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis']
    },
    {
      category: t('solutions.tech.cat_cloud_devops'),
      items: ['Docker', 'GitHub Actions', 'Nginx', 'Linux', 'AWS']
    },
    {
      category: t('solutions.tech.cat_integrations'),
      items: ['Stripe', 'Webhooks', 'OAuth', t('solutions.tech.placeholder_payment_providers')]
    }
  ])
</script>

<style scoped>
  .nx-tech-expertise__head {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 32px;
    align-items: end;
    margin-bottom: 40px;
  }
  .nx-tech-expertise__title {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    margin: 10px 0 0;
  }
  .nx-tech-expertise__side {
    color: var(--nx-mute);
    font-size: 17px;
    max-width: 38ch;
  }

  .nx-tech-expertise__note {
    margin-top: 24px;
  }

  @media (max-width: 640px) {
    .nx-tech-expertise__head {
      grid-template-columns: 1fr;
    }
  }
</style>
