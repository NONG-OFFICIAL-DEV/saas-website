<template>
  <section id="menu" class="nx-section nx-menu">
    <div class="nx-container nx-menu__grid">
      <div class="nx-menu__visual nx-reveal">
        <NxPhoneFrame>
          <p class="nx-menu__cafe-name">Golden Hour Café</p>
          <div class="nx-menu__chips">
            <span
              v-for="cat in categories"
              :key="cat"
              class="nx-menu__chip"
              :class="{ 'is-active': cat === 'Coffee' }"
              >{{ cat }}</span
            >
          </div>
          <ul class="nx-menu__items">
            <li v-for="item in items" :key="item.name" class="nx-menu__item">
              <span class="nx-menu__item-thumb" />
              <span class="nx-menu__item-copy">
                <strong>{{ item.name }}</strong>
                <span class="nx-menu__item-desc">{{ item.description }}</span>
              </span>
              <span class="nx-menu__item-price">{{ item.price }}</span>
            </li>
          </ul>
          <button type="button" class="nx-btn nx-btn--primary nx-menu__order-btn">
            View order · 2 items
          </button>
        </NxPhoneFrame>

        <div class="nx-menu__editor" aria-hidden="true">
          <p class="nx-mono">Editor</p>
          <p class="nx-menu__editor-price">$3.50</p>
          <span class="nx-menu__editor-chip">Live in 1 second</span>
        </div>
      </div>

      <div class="nx-menu__copy nx-reveal">
        <span class="nx-mono nx-mono--accent">Menu · Restaurants and cafés</span>
        <h2 class="nx-menu__title">Your menu, one scan away.</h2>
        <p class="nx-menu__lead">
          Customers scan a code at their table and see your full menu instantly — photos, prices
          and categories, always up to date.
        </p>
        <NxFeatureList
          numbered
          :items="[
            { title: 'QR code for every table or counter' },
            { title: 'Photos, categories and descriptions' },
            { title: 'Edit prices and items in seconds' },
            { title: 'Works on any phone, nothing to install' }
          ]"
        />
        <a href="#menu" class="nx-link nx-menu__explore">Explore product <NxArrowIcon /></a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  const categories = ['Coffee', 'Pastries', 'Breakfast']

  const items = [
    { name: 'Flat white', description: 'Double shot, steamed milk', price: '$3.50' },
    { name: 'Iced latte', description: 'Espresso over ice, milk of choice', price: '$4.00' },
    { name: 'Butter croissant', description: 'Baked fresh every morning', price: '$2.75' }
  ]
</script>

<style scoped>
  .nx-menu__grid {
    display: grid;
    grid-template-columns: 0.9fr 1.1fr;
    gap: 64px;
    align-items: center;
  }

  .nx-menu__visual {
    position: relative;
    max-width: 340px;
    margin-inline: auto;
  }

  .nx-menu__cafe-name {
    text-align: center;
    font-family: var(--nx-font-heading);
    font-weight: 800;
    color: var(--nx-ink);
    margin: 0 0 12px;
  }

  .nx-menu__chips {
    display: flex;
    gap: 8px;
    margin-bottom: 14px;
    justify-content: center;
    flex-wrap: wrap;
  }
  .nx-menu__chip {
    font-size: 12px;
    font-weight: 600;
    padding: 4px 12px;
    border-radius: 999px;
    border: 1px solid var(--nx-line);
    color: var(--nx-mute);
  }
  .nx-menu__chip.is-active {
    background: var(--nx-ink);
    color: var(--nx-cream);
    border-color: var(--nx-ink);
  }

  .nx-menu__items {
    list-style: none;
    margin: 0 0 16px;
    padding: 0;
  }
  .nx-menu__item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 0;
    border-top: 1px solid var(--nx-line);
  }
  .nx-menu__item:first-child {
    border-top: none;
  }
  .nx-menu__item-thumb {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    background: var(--nx-tint);
    flex-shrink: 0;
  }
  .nx-menu__item-copy {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    font-size: 13px;
  }
  .nx-menu__item-copy strong {
    font-size: 14px;
    color: var(--nx-ink);
  }
  .nx-menu__item-desc {
    color: var(--nx-mute);
  }
  .nx-menu__item-price {
    font-size: 14px;
    font-weight: 700;
    color: var(--nx-ink);
    flex-shrink: 0;
  }

  .nx-menu__order-btn {
    width: 100%;
    border: none;
  }

  .nx-menu__editor {
    position: absolute;
    top: -18px;
    right: 0;
    width: 150px;
    background: var(--nx-surface);
    border: 1.5px solid var(--nx-ink);
    border-radius: 12px;
    padding: 12px;
    box-shadow: 0 10px 24px rgba(23, 23, 23, 0.1);
  }
  .nx-menu__editor-price {
    font-weight: 800;
    font-size: 20px;
    color: var(--nx-ink);
    margin: 6px 0;
  }
  .nx-menu__editor-chip {
    display: inline-block;
    font-size: 11px;
    font-weight: 700;
    color: var(--nx-orange);
    border: 1px solid var(--nx-orange);
    border-radius: 999px;
    padding: 2px 8px;
  }

  .nx-menu__title {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    margin: 10px 0 16px;
  }
  .nx-menu__lead {
    margin: 0 0 28px;
    max-width: 50ch;
  }
  .nx-menu__explore {
    display: inline-flex;
    margin-top: 28px;
  }

  @media (max-width: 860px) {
    .nx-menu__grid {
      grid-template-columns: 1fr;
      gap: 40px;
    }
  }

  @media (max-width: 640px) {
    .nx-menu__editor {
      position: static;
      margin: 16px auto 0;
    }
  }
</style>
