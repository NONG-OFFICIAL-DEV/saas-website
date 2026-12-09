// Nexstack "All Products" page — one typed entry per product, read by the
// directory list, the featured showcases and the navbar's product dropdown.
// To add a new product: append an entry here, then add a matching
// `NxFeaturedTile`/`NxFeaturedLarge` usage in `pages/products/index.vue`'s
// featured section with a bespoke `#preview`.

export type ProductCategory = 'business' | 'restaurant-retail' | 'creative-studio' | 'productivity'

export type ProductStatus = 'available' | 'early-access' | 'coming-soon'

export interface Product {
  id: string
  number: string
  name: string
  description: string
  categories: ProductCategory[]
  status: ProductStatus
  features: string[]
  href: string
}

// Values below are i18n KEYS, not display text (`name` is the one
// exception — real product/brand names are never translated, per the
// site's i18n rules) — consumers (NxNavbar.vue, NxDirectoryRow.vue,
// NxProductDirectory.vue, useProductFilter.ts) must run these through t().
// Keep in sync with the `products.config.*` keys in i18n/locales/{en,km}.json.
export const categoryLabels: Record<ProductCategory, string> = {
  business: 'products.config.category_business',
  'restaurant-retail': 'products.config.category_restaurant_retail',
  'creative-studio': 'products.config.category_creative_studio',
  productivity: 'products.config.category_productivity'
}

export const categoryTabs: Array<{ id: 'all' | ProductCategory; label: string }> = [
  { id: 'all', label: 'products.config.tab_all' },
  { id: 'business', label: 'products.config.category_business' },
  { id: 'restaurant-retail', label: 'products.config.category_restaurant_retail' },
  { id: 'creative-studio', label: 'products.config.category_creative_studio' },
  { id: 'productivity', label: 'products.config.category_productivity' }
]

export const statusLabels: Record<ProductStatus, string> = {
  available: 'products.config.status_available',
  'early-access': 'products.config.status_early_access',
  'coming-soon': 'products.config.status_coming_soon'
}

// Statuses/categories below are working copy — see the directory section's
// own on-page note. [CONFIRM: real launch status of each product]
export const products: Product[] = [
  {
    id: 'smart-store',
    number: '01',
    name: 'Smart Store',
    description: 'products.config.smart_store_description',
    categories: ['business', 'restaurant-retail'],
    status: 'available',
    features: [
      'products.config.smart_store_feature_1',
      'products.config.smart_store_feature_2',
      'products.config.smart_store_feature_3',
      'products.config.smart_store_feature_4'
    ],
    href: '/#store'
  },
  {
    id: 'menu',
    number: '02',
    name: 'Nexstack Menu',
    description: 'products.config.menu_description',
    categories: ['restaurant-retail'],
    status: 'available',
    features: [
      'products.config.menu_feature_1',
      'products.config.menu_feature_2',
      'products.config.menu_feature_3'
    ],
    href: '/#menu'
  },
  {
    id: 'photo-studio',
    number: '03',
    name: 'Photo Studio',
    description: 'products.config.photo_studio_description',
    categories: ['creative-studio', 'business'],
    status: 'early-access',
    features: [
      'products.config.photo_studio_feature_1',
      'products.config.photo_studio_feature_2',
      'products.config.photo_studio_feature_3'
    ],
    href: '/#studio'
  },
  {
    id: 'future',
    number: '04',
    name: 'Future Products',
    description: 'products.config.future_description',
    categories: ['productivity'],
    status: 'coming-soon',
    features: [],
    href: '/solutions#inquiry'
  }
]
