<template>
  <section class="nx-section nx-ecosystem">
    <div class="nx-container">
      <div class="nx-ecosystem__head nx-reveal">
        <span class="nx-mono">Product ecosystem</span>
        <h2 class="nx-ecosystem__title">Different products. <span class="nx-ecosystem__accent">One vision.</span></h2>
        <p class="nx-ecosystem__lead">
          Every Nexstack product is built on the same foundation — the same quality, the same
          design language, and the same commitment to making business operations simpler.
        </p>
      </div>

      <div class="nx-ecosystem__diagram-wrap nx-reveal nx-scroll-x">
        <svg
          class="nx-ecosystem__diagram"
          viewBox="0 0 800 300"
          role="img"
          aria-label="Diagram showing Smart Store, Menu, Photo Studio and future products all connected to the central Nexstack ecosystem"
        >
          <g stroke="var(--nx-line)" stroke-width="1.5">
            <line x1="400" y1="150" x2="170" y2="60" />
            <line x1="400" y1="150" x2="630" y2="60" />
            <line x1="400" y1="150" x2="170" y2="240" />
            <line x1="400" y1="150" x2="630" y2="240" />
          </g>

          <circle cx="400" cy="150" r="54" fill="none" stroke="var(--nx-orange)" stroke-width="1.5" />
          <text x="400" y="155" text-anchor="middle" font-size="15" font-weight="700" fill="var(--nx-ink)">
            Nexstack
          </text>

          <g v-for="node in nodes" :key="node.label">
            <circle :cx="node.x" :cy="node.y" r="40" fill="none" stroke="var(--nx-ink)" stroke-width="1.5" />
            <text :x="node.x" :y="node.y + 4" text-anchor="middle" font-size="12.5" fill="var(--nx-ink)">
              {{ node.label }}
            </text>
          </g>
        </svg>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  const nodes = [
    { label: 'Smart Store', x: 170, y: 60 },
    { label: 'Menu', x: 630, y: 60 },
    { label: 'Photo Studio', x: 170, y: 240 },
    { label: 'More', x: 630, y: 240 }
  ]
</script>

<style scoped>
  .nx-ecosystem__head {
    max-width: 640px;
    margin: 0 auto 56px;
    text-align: center;
  }
  .nx-ecosystem__title {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    margin: 10px 0 20px;
  }
  .nx-ecosystem__accent {
    color: var(--nx-orange);
  }
  .nx-ecosystem__lead {
    margin: 0 auto;
    max-width: 52ch;
  }

  .nx-ecosystem__diagram-wrap {
    max-width: 800px;
    margin: 0 auto;
  }
  .nx-ecosystem__diagram {
    display: block;
    width: 100%;
    min-width: 560px;
    height: auto;
  }
</style>
