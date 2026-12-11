import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getHero, getAbout, getFooter } from '~/services/cms/siteContent'
import type { HeroContent, AboutContent, FooterContent } from '~/types'

// Mirrors the CMS backend's seeded content (see
// backend/app/Console/Commands/SeedCmsFromFrontend.php) — used if the API
// is unreachable so the site never breaks or shows blank sections.
export const FALLBACK_HERO: HeroContent = {
  badge_text: 'DIGITAL PRODUCTS · BUSINESS SOLUTIONS',
  headline_prefix: 'Build',
  headline_accent: 'smarter.',
  subheadline_prefix: 'Run',
  subheadline_accent: 'better.',
  description:
    'Everything your business needs to operate, grow, and work smarter, powered by thoughtfully designed digital products.',
  cta_primary_label: 'Explore our products',
  cta_secondary_label: 'About Nexstack',
  cta_secondary_url: '/about'
}

export const FALLBACK_ABOUT: AboutContent = {
  hero_tag: 'About',
  hero_heading_lead: 'A developer who turns ideas into',
  hero_heading_accent: 'digital experiences.',
  hero_description:
    'Nexstack is an independent freelance brand focused on building modern websites, applications, and digital solutions that help businesses grow.',
  hero_cta_primary_label: 'Work with me',
  hero_cta_secondary_label: 'What I do',

  story_title: 'Why I build these products',
  story_content:
    'Many small businesses still rely on notebooks, spreadsheets, chat messages, or several disconnected tools to manage their daily operations.\n\nI wanted to build something simpler — software that business owners can understand, use, and grow with without needing technical knowledge.',

  approach_tag: 'My Approach',
  approach_title: 'How I build',
  approach_cards: [
    {
      icon: 'mdi-lightbulb-outline',
      title: 'Simple',
      description: "Software should be easy to understand, even if you're not technical."
    },
    {
      icon: 'mdi-target',
      title: 'Practical',
      description: 'I focus on solving real business problems rather than adding unnecessary complexity.'
    },
    {
      icon: 'mdi-currency-usd',
      title: 'Affordable',
      description: 'I want useful business software to be accessible to small and growing businesses.'
    },
    {
      icon: 'mdi-refresh',
      title: 'Always Improving',
      description: 'Products evolve through real feedback, testing, and continuous improvement.'
    }
  ],

  audience_tag: 'Who I Build For',
  audience_title: 'Built for small businesses',
  audience_description: "Technology shouldn't be the difficult part of running a business.",
  audience_examples: [
    {
      icon: 'mdi-camera-outline',
      label: 'Photography Studios',
      description: 'Manage bookings, packages, and client galleries in one simple system.',
      image_url: 'https://jonathantaylorphotography.com/wp-content/uploads/2019/01/photography-studio-rental-bangkok.jpg',
      featured: false
    },
    {
      icon: 'mdi-coffee-outline',
      label: 'Coffee Shops',
      description: 'Quick order taking, till management, and simple daily sales tracking.',
      image_url: '',
      featured: false
    },
    {
      icon: 'mdi-silverware-fork-knife',
      label: 'Restaurants',
      description: 'Table orders, kitchen display, and multi-branch management in one POS.',
      image_url: '',
      featured: true
    },
    {
      icon: 'mdi-storefront-outline',
      label: 'Retail Stores',
      description: 'Track inventory, ring up sales, and know what’s moving off the shelves.',
      image_url: '',
      featured: false
    },
    {
      icon: 'mdi-store-outline',
      label: 'Small Businesses',
      description: 'Any business that needs simple, reliable tools without the complexity.',
      image_url: '',
      featured: false
    }
  ],

  products_tag: 'What I Build',
  products_title: 'What I build',
  products_description: 'I create practical software designed around real business workflows.',

  email: 'phloeutnong@gmail.com',
  profile_photo_url: '',
  profile_greeting: "Hi, I'm Nong.",
  profile_name: 'Nong Phloeut',
  profile_bio:
    "I'm a software developer who enjoys turning real-world business problems into simple software products.",
  profile_skills: [],
  profile_based_in: 'Phnom Penh, Cambodia',
  profile_role: 'Independent developer',
  profile_availability_status: '[Add availability]',
  socials: [
    { name: 'Email', href: 'mailto:phloeutnong@gmail.com' },
    { name: 'Telegram', href: 'https://t.me/Nong_Phloeut' },
    { name: 'Facebook', href: 'https://www.facebook.com/share/18nWjqydNc/?mibextid=wwXIfr' },
    { name: 'TikTok', href: 'https://www.tiktok.com/@nexstack.tech?_r=1' }
  ],

  cta_title_line1: 'Have an idea?',
  cta_title_line2: "Let's build it.",
  cta_description: "Tell me what you have in mind. I'll reply with a few questions and a simple next step.",
  cta_primary_label: 'Start a conversation',
  cta_secondary_label: ''
}

export const FALLBACK_FOOTER: FooterContent = {
  email: 'phloeutnong@gmail.com',
  phone: '066 53 86 01',
  address: 'Phnom Penh, Cambodia',
  telegram_handle: 'Nong_Phloeut',
  telegram_url: 'https://t.me/Nong_Phloeut',
  availability_status: '[Open for new projects: add your status]',
  availability_note: "Project inquiries welcome. [Typical reply time: add yours]",
  socials: [
    { name: 'Telegram', href: 'https://t.me/Nong_Phloeut' },
    { name: 'Facebook', href: 'https://www.facebook.com/share/18nWjqydNc/?mibextid=wwXIfr' },
    { name: 'TikTok', href: 'https://www.tiktok.com/@nexstack.tech?_r=1' }
  ]
}

export const useSiteContentStore = defineStore('siteContent', () => {
  // Start from the fallback so sections render real copy immediately —
  // never a blank flash while the CMS fetch resolves.
  const hero = ref<HeroContent>({ ...FALLBACK_HERO })
  const about = ref<AboutContent>({ ...FALLBACK_ABOUT })
  const footer = ref<FooterContent>({ ...FALLBACK_FOOTER })
  // Cache the in-flight PROMISE, not just a loaded boolean. Multiple sibling
  // components fetch the same block (e.g. NxAboutHero + NxAboutCta both call
  // fetchAbout()) — a boolean guard only stops a second network request, it
  // doesn't make the second caller wait for the first's fetch to finish, so
  // it could return the pre-fetch fallback if called while the first fetch
  // is still in flight. Sharing one promise means every caller genuinely
  // awaits the same resolution regardless of call order.
  let heroPromise: Promise<HeroContent> | null = null
  let aboutPromise: Promise<AboutContent> | null = null
  let footerPromise: Promise<FooterContent> | null = null

  function fetchHero() {
    if (!heroPromise) {
      heroPromise = (async () => {
        try {
          const data = await getHero()
          if (data) hero.value = data
        } catch {
          // keep fallback
        }
        return hero.value
      })()
    }
    return heroPromise
  }

  function fetchAbout() {
    if (!aboutPromise) {
      aboutPromise = (async () => {
        try {
          const data = await getAbout()
          // Merge over the fallback rather than replace it outright: if the
          // CMS row hasn't been re-saved yet through the new About admin
          // form, it may still be missing newer fields — this keeps the
          // page from rendering with undefined arrays instead of falling
          // back cleanly.
          if (data) about.value = { ...FALLBACK_ABOUT, ...data }
        } catch {
          // keep fallback
        }
        return about.value
      })()
    }
    return aboutPromise
  }

  function fetchFooter() {
    if (!footerPromise) {
      footerPromise = (async () => {
        try {
          const data = await getFooter()
          if (data) footer.value = data
        } catch {
          // keep fallback
        }
        return footer.value
      })()
    }
    return footerPromise
  }

  return { hero, about, footer, fetchHero, fetchAbout, fetchFooter }
})
