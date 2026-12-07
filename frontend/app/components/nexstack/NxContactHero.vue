<template>
  <section class="nx-contact-hero">
    <noscript v-html="noJsMarkup" />
    <div class="nx-container nx-contact-hero__inner">
      <p
        class="nx-mono nx-contact-hero__eyebrow"
        :class="{ 'nx-hero-anim': fontsReady }"
        style="animation-delay: 0ms"
      >
        LET'S CONNECT
      </p>
      <h1
        class="nx-contact-hero__title"
        :class="{ 'nx-hero-anim': fontsReady }"
        style="animation-delay: 120ms"
      >
        Have a project in mind?
        <span class="nx-contact-hero__accent">Let's make it happen.</span>
      </h1>
      <p
        class="nx-contact-hero__lead"
        :class="{ 'nx-hero-anim': fontsReady }"
        style="animation-delay: 240ms"
      >
        Have an idea, need a website, or looking for a developer? I'd love to hear what you're
        working on.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { ref, onMounted } from 'vue'

  // The heading text visibly jumped mid-animation: Google Fonts' `display=
  // swap` can finish loading Manrope 800 partway through the 750-990ms
  // entrance animation, reflowing the still-translating heading to the real
  // font's metrics — reads as a jerk/twitch. Holding the animation (and the
  // text itself, via the opacity:0 base below) until fonts are actually
  // loaded means the swap always happens before anything starts moving. The
  // timeout is just a safety net so the hero never stays hidden if font
  // loading stalls.
  const fontsReady = ref(false)
  // v-html (not a templated child) so Vue's hydration never diffs this
  // subtree — real browsers parse <noscript> content as inert text when
  // scripting is enabled and as real markup when it's disabled, which a
  // normal vnode child would mismatch on during hydration.
  const noJsMarkup = '<span class="nx-contact-hero__no-js"></span>'

  onMounted(() => {
    if (!document.fonts) {
      fontsReady.value = true
      return
    }
    const timeout = setTimeout(() => {
      fontsReady.value = true
    }, 600)
    document.fonts.ready.then(() => {
      clearTimeout(timeout)
      fontsReady.value = true
    })
  })
</script>

<style scoped>
  .nx-contact-hero {
    padding: 96px 0 72px;
  }

  /* .nx-contact-hero__inner {
    max-width: 1100px;
  } */

  .nx-contact-hero__eyebrow {
    color: var(--nx-orange);
    margin: 0 0 24px;
    opacity: 0;
  }

  .nx-contact-hero__title {
    font-size: clamp(3rem, 8.6vw, 8.5rem);
    line-height: 0.9;
    margin: 0 0 28px;
    opacity: 0;
  }
  .nx-contact-hero__accent {
    color: var(--nx-orange);
  }

  .nx-contact-hero__lead {
    font-size: 19px;
    max-width: 52ch;
    opacity: 0;
  }

  .nx-hero-anim {
    animation: nx-fade-up 750ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  /* <noscript>'s children only ever enter the real DOM when JS is disabled
     (and hence this component's fontsReady gate can never run) — this
     sibling selector keeps the hero visible for that case without needing
     a <style> tag inside the template, which Vue's compiler rejects. */
  .nx-contact-hero__no-js ~ .nx-contact-hero__inner .nx-contact-hero__eyebrow,
  .nx-contact-hero__no-js ~ .nx-contact-hero__inner .nx-contact-hero__title,
  .nx-contact-hero__no-js ~ .nx-contact-hero__inner .nx-contact-hero__lead {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    .nx-contact-hero__eyebrow,
    .nx-contact-hero__title,
    .nx-contact-hero__lead {
      opacity: 1;
    }
    .nx-hero-anim {
      animation: none;
    }
  }
</style>
