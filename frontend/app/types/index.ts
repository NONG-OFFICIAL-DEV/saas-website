// Shared shapes returned by the CMS backend (SaaS_Website/backend). Kept
// pragmatic, not exhaustive — matches what each Resource actually returns
// (see backend/app/Http/Resources/*.php), not a full generated schema.

export interface ProductFeature {
  id: string
  icon: string | null
  title: string
  description: string | null
  sort_order: number
}

export interface ProductScreenshot {
  id: string
  url: string
  alt_text: string | null
  caption: string | null
  sort_order: number
}

export interface ProductFaq {
  id: string
  question: string
  answer: string
  sort_order: number
}

export interface ProductFeatureItem {
  id: string
  slug: string | null
  icon: string | null
  image_url: string | null
  video_url: string | null
  badge: 'popular' | 'new' | 'pro' | null
  cta_url: string | null
  sort_order: number
  is_active: boolean
  title: string
  description: string | null
  benefits: string[]
  cta_label: string | null
}

export type ProductFeatureSectionType = 'feature-grid' | 'feature-showcase' | 'feature-detail' | 'workflow'

export interface ProductFeatureSection {
  id: string
  type: ProductFeatureSectionType
  sort_order: number
  is_active: boolean
  title: string | null
  subtitle: string | null
  items: ProductFeatureItem[]
}

export interface ProductTranslation {
  locale: string
  name: string
  tagline: string | null
  summary: string | null
  description: string | null
  cta_label: string | null
  seo_title: string | null
  seo_description: string | null
}

export interface Product {
  id: string
  slug: string
  status: 'live' | 'beta' | 'coming_soon'
  cta_type: 'register' | 'external_link'
  cta_url: string | null
  accent_color: string
  logo_url: string | null
  hero_image_url: string | null
  demo_video_url: string | null
  sort_order: number
  is_published: boolean
  name: string
  tagline: string | null
  summary: string | null
  description: string | null
  cta_label: string | null
  seo_title: string | null
  seo_description: string | null
  product_features?: ProductFeature[]
  product_screenshots?: ProductScreenshot[]
  faqs?: ProductFaq[]
  feature_sections?: ProductFeatureSection[]
  // Every locale's raw row — only present on the admin editor's `show`
  // response (see Admin\ProductController::translationsPayload), used to
  // populate the editor's language switcher. Public responses only expose
  // the top-level fields already resolved to the visitor's locale.
  translations?: ProductTranslation[]
}

export interface OnboardingSubmission {
  id: string
  product_slug: string
  business_name: string
  owner_first_name: string
  owner_last_name: string
  email: string
  phone: string | null
  plan_code: string | null
  status: 'success' | 'failed'
  error_message: string | null
  created_at: string
}

export interface AdminUser {
  id: string
  name: string
  email: string
}

export interface SocialLink {
  name: string
  href: string
}

export interface NavItem {
  label: string
  description?: string | null
  icon?: string | null
  to: string
}

export interface NavSection {
  key: string
  type: 'dropdown' | 'link'
  label: string
  to?: string
  items?: NavItem[]
  viewAllLabel?: string
  viewAllTo?: string
}

// Site content blocks are genuinely dynamic CMS blobs (see
// SiteContentSeeder.php / services/siteContent.ts's flatten()/split()) —
// loosely typed on purpose rather than modeling every optional field. The
// handful of fields templates actually iterate/index directly (socials,
// contact info) are called out so `v-for`/property access type-checks
// without widening to `unknown`.
export interface HeroContent {
  id?: string
  badge_text?: string
  // Split prefix/accent rather than one `headline` string: the UI renders
  // the last word/phrase in an accent color, and Khmer has no spaces to
  // safely join two translated fragments back together with — see
  // backend/app/Console/Commands/SeedCmsFromFrontend.php for the full
  // rationale.
  headline_prefix?: string
  headline_accent?: string
  subheadline_prefix?: string
  subheadline_accent?: string
  description?: string
  trust_line?: string
  cta_primary_label?: string
  cta_secondary_label?: string
  cta_secondary_url?: string
  stats?: { num: string; label: string }[]
  [key: string]: unknown
}

export interface AboutApproachCard {
  icon: string
  title: string
  description: string
}

export interface AboutAudienceExample {
  icon: string
  label: string
  description: string
  image_url: string
  featured: boolean
}

export interface AboutContent {
  id?: string
  hero_tag?: string
  // Split lead/accent for the same reason as HeroContent above.
  hero_heading_lead?: string
  hero_heading_accent?: string
  hero_description?: string
  hero_cta_primary_label?: string
  hero_cta_secondary_label?: string
  story_title?: string
  story_content?: string
  approach_tag?: string
  approach_title?: string
  approach_cards?: AboutApproachCard[]
  audience_tag?: string
  audience_title?: string
  audience_description?: string
  audience_examples?: AboutAudienceExample[]
  products_tag?: string
  products_title?: string
  products_description?: string
  email?: string
  profile_photo_url?: string
  profile_greeting?: string
  profile_name?: string
  profile_bio?: string
  profile_skills?: string[]
  // Shown in NxAboutHero.vue's fact list.
  profile_based_in?: string
  profile_role?: string
  profile_availability_status?: string
  socials?: SocialLink[]
  // Split line1/line2 for the same reason as HeroContent's headline.
  cta_title_line1?: string
  cta_title_line2?: string
  cta_description?: string
  cta_primary_label?: string
  cta_secondary_label?: string
  [key: string]: unknown
}

export interface FooterContent {
  id?: string
  email?: string
  phone?: string
  address?: string
  telegram_handle?: string
  telegram_url?: string
  availability_status?: string
  availability_note?: string
  socials?: SocialLink[]
  [key: string]: unknown
}

