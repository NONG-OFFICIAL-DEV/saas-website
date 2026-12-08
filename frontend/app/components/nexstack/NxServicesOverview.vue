<template>
  <section id="services" class="nx-section nx-services-overview">
    <div class="nx-container">
      <div class="nx-services-overview__head nx-reveal">
        <div>
          <span class="nx-mono nx-mono--accent">What we do</span>
          <h2 class="nx-services-overview__title">Six services. One studio.</h2>
        </div>
        <p class="nx-services-overview__side">
          From first sketch to a live, maintained product — one team across design,
          engineering and operations.
        </p>
      </div>

      <div class="nx-services-overview__grid nx-reveal">
        <NxServiceTile
          v-for="service in services"
          :key="service.id"
          :number="service.number"
          :category="service.category"
          :name="service.name"
          :description="service.tileDescription"
          :href="`#${service.id}`"
          :span="service.tileSpan"
        >
          <template #illustration>
            <NxServiceIllustration :kind="service.id" />
          </template>
        </NxServiceTile>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { services } from '~/config/services'
</script>

<style scoped>
  .nx-services-overview__head {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 32px;
    align-items: end;
    margin-bottom: 48px;
  }
  .nx-services-overview__title {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    margin: 10px 0 0;
  }
  .nx-services-overview__side {
    color: var(--nx-mute);
    font-size: 17px;
    max-width: 38ch;
  }

  .nx-services-overview__grid {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    border-top: 1px solid var(--nx-line);
    border-left: 1px solid var(--nx-line);
  }

  @media (max-width: 640px) {
    .nx-services-overview__head {
      grid-template-columns: 1fr;
    }
  }
</style>
