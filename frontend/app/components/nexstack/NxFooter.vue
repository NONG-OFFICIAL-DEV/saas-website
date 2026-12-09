<template>
  <footer class="nx-footer">
    <div class="nx-container">
      <div class="nx-footer__top">
        <div class="nx-footer__brand">
          <a :href="localePath('/')" class="nx-footer__logo">
            <span class="nx-footer__logo-mark" aria-hidden="true">
              <span />
              <span />
              <span class="is-accent" />
            </span>
            <span class="nx-footer__wordmark">Nexstack</span>
          </a>
          <p class="nx-footer__desc">
            {{ t('footer.brand_desc') }}
          </p>
        </div>

        <nav
          v-for="col in columns"
          :key="col.titleKey"
          class="nx-footer__col"
          :aria-label="t(col.titleKey)"
        >
          <p class="nx-mono nx-footer__col-title">{{ t(col.titleKey) }}</p>
          <ul>
            <li v-for="link in col.links" :key="link.labelKey">
              <a :href="localePath(link.href)" class="nx-footer__link">{{ t(link.labelKey) }}</a>
            </li>
          </ul>
        </nav>
      </div>

      <div class="nx-footer__bottom">
        <p class="nx-footer__copyright">{{ t('footer.copyright') }}</p>
        <div class="nx-footer__social">
          <a href="#" :aria-label="t('footer.social_x')" class="nx-footer__social-link">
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
          <a href="#" :aria-label="t('footer.social_linkedin')" class="nx-footer__social-link">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.6" />
              <path d="M8 10v7M8 7.5v.01M12 17v-4.5a2 2 0 0 1 4 0V17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            </svg>
          </a>
          <a href="#" :aria-label="t('footer.social_instagram')" class="nx-footer__social-link">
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
  const { t } = useI18n()
  const localePath = useLocalePath()

  const columns = [
    {
      titleKey: 'footer.services_heading',
      links: [
        { labelKey: 'footer.service_web', href: '/solutions#web' },
        { labelKey: 'footer.service_software', href: '/solutions#software' },
        { labelKey: 'footer.service_mobile', href: '/solutions#mobile' },
        { labelKey: 'footer.service_design', href: '/solutions#design' },
        { labelKey: 'footer.service_cloud', href: '/solutions#cloud' },
        { labelKey: 'footer.service_api', href: '/solutions#api' }
      ]
    },
    {
      titleKey: 'footer.products_heading',
      links: [
        { labelKey: 'footer.product_smart_store', href: '/#store' },
        { labelKey: 'footer.product_menu', href: '/#menu' },
        { labelKey: 'footer.product_photo_studio', href: '/#studio' },
        { labelKey: 'footer.product_all', href: '/products' }
      ]
    },
    {
      titleKey: 'footer.company_heading',
      links: [
        { labelKey: 'nav.about', href: '/about' },
        { labelKey: 'nav.contact', href: '/contact' }
      ]
    },
    {
      titleKey: 'footer.resources_heading',
      links: [{ labelKey: 'footer.resources_guides', href: '/resources' }]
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
