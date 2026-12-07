<template>
  <footer class="nx-footer">
    <div class="nx-container">
      <div class="nx-footer__top">
        <div class="nx-footer__brand">
          <a href="/" class="nx-footer__logo">
            <span class="nx-footer__logo-mark" aria-hidden="true">
              <span />
              <span />
              <span class="is-accent" />
            </span>
            <span class="nx-footer__wordmark">Nexstack</span>
          </a>
          <p class="nx-footer__desc">
            A multi-product technology brand building digital tools for everyday business
            operations.
          </p>
        </div>

        <nav
          v-for="col in columns"
          :key="col.title"
          class="nx-footer__col"
          :aria-label="col.title"
        >
          <p class="nx-mono nx-footer__col-title">{{ col.title }}</p>
          <ul>
            <li v-for="link in col.links" :key="link.label">
              <a :href="link.href" class="nx-footer__link">{{ link.label }}</a>
            </li>
          </ul>
        </nav>
      </div>

      <div class="nx-footer__bottom">
        <p class="nx-footer__copyright">© 2026 Nexstack. All rights reserved.</p>
        <div class="nx-footer__social">
          <a href="#" aria-label="Nexstack on X" class="nx-footer__social-link">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path
                d="M4 4l16 16M20 4L4 20"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              />
            </svg>
          </a>
          <a href="#" aria-label="Nexstack on LinkedIn" class="nx-footer__social-link">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.6" />
              <path d="M8 10v7M8 7.5v.01M12 17v-4.5a2 2 0 0 1 4 0V17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            </svg>
          </a>
          <a href="#" aria-label="Nexstack on Instagram" class="nx-footer__social-link">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.6" />
              <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6" />
              <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
  const columns = [
    {
      title: 'Services',
      links: [
        { label: 'Website development', href: '/solutions#web' },
        { label: 'Software and systems', href: '/solutions#software' },
        { label: 'Mobile apps', href: '/solutions#mobile' },
        { label: 'UI/UX and product design', href: '/solutions#design' },
        { label: 'Cloud and DevOps', href: '/solutions#cloud' },
        { label: 'API and integration', href: '/solutions#api' }
      ]
    },
    {
      title: 'Products',
      links: [
        { label: 'Smart Store', href: '/products/nexstack-pos' },
        { label: 'Menu', href: '/#menu' },
        { label: 'Photo Studio', href: '/products/studio-management' },
        { label: 'All products', href: '/products' }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Careers', href: '/about' },
        { label: 'Contact', href: '/contact' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { label: 'Help center', href: '/help' },
        { label: 'Documentation', href: '/documentation' },
        { label: 'Blog', href: '/blog' },
        { label: 'Guides', href: '/resources' }
      ]
    }
  ]
</script>

<style scoped>
  .nx-footer {
    border-top: 1px solid var(--nx-line);
    padding-top: 64px;
  }

  .nx-footer__top {
    display: grid;
    grid-template-columns: 1.6fr repeat(4, 1fr);
    gap: 32px;
    padding-bottom: 48px;
  }

  .nx-footer__logo {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    color: var(--nx-ink);
  }
  .nx-footer__logo-mark {
    display: inline-flex;
    flex-direction: column;
    gap: 3px;
    width: 20px;
  }
  .nx-footer__logo-mark span {
    height: 3px;
    border-radius: 999px;
    background: var(--nx-ink);
  }
  .nx-footer__logo-mark span:nth-child(2) {
    width: 70%;
  }
  .nx-footer__logo-mark span.is-accent {
    width: 100%;
    background: var(--nx-orange);
  }
  .nx-footer__wordmark {
    font-family: var(--nx-font-heading);
    font-weight: 800;
    font-size: 19px;
  }

  .nx-footer__desc {
    margin: 16px 0 0;
    max-width: 32ch;
    font-size: 15px;
  }

  .nx-footer__col-title {
    margin: 0 0 16px;
  }
  .nx-footer__col ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .nx-footer__link {
    color: var(--nx-body);
    text-decoration: none;
    font-size: 15px;
    transition: color 200ms ease;
  }
  .nx-footer__link:hover {
    color: var(--nx-orange);
  }

  .nx-footer__bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 24px 0;
    border-top: 1px solid var(--nx-line);
    flex-wrap: wrap;
  }
  .nx-footer__copyright {
    margin: 0;
    font-size: 14px;
    color: var(--nx-mute);
  }
  .nx-footer__social {
    display: flex;
    gap: 8px;
  }
  .nx-footer__social-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 8px;
    color: var(--nx-body);
    transition: color 200ms ease;
  }
  .nx-footer__social-link:hover {
    color: var(--nx-orange);
  }

  @media (max-width: 860px) {
    .nx-footer__top {
      grid-template-columns: 1fr 1fr;
    }
    .nx-footer__brand {
      grid-column: 1 / -1;
      margin-bottom: 16px;
    }
  }

  @media (max-width: 480px) {
    .nx-footer__top {
      grid-template-columns: 1fr;
    }
  }
</style>
