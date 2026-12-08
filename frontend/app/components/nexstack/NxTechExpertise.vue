<template>
  <section class="nx-section nx-tech-expertise">
    <div class="nx-container">
      <div class="nx-tech-expertise__head nx-reveal">
        <div>
          <span class="nx-mono nx-mono--accent">Technology expertise</span>
          <h2 class="nx-tech-expertise__title">The right tools for the job.</h2>
        </div>
        <p class="nx-tech-expertise__side">We choose a stack for your project, not for ours.</p>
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
        Confirm this list matches your real stack before launch.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
  const rows = [
    { category: 'Frontend', items: ['React', 'Next.js', 'Vue', 'TypeScript', 'Tailwind CSS'] },
    { category: 'Backend', items: ['Node.js', 'Laravel', 'Python', 'REST', 'GraphQL'] },
    { category: 'Mobile', items: ['Swift', 'Kotlin', 'Flutter', 'React Native'] },
    { category: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
    { category: 'Cloud and DevOps', items: ['Docker', 'GitHub Actions', 'Nginx', 'Linux', 'AWS'] },
    { category: 'Integrations', items: ['Stripe', 'Webhooks', 'OAuth', '[YOUR PAYMENT PROVIDERS]'] }
  ]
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
