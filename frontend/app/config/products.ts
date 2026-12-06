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

export const categoryLabels: Record<ProductCategory, string> = {
  business: 'Business Management',
  'restaurant-retail': 'Restaurant & Retail',
  'creative-studio': 'Creative & Studio',
  productivity: 'Productivity'
}

export const categoryTabs: Array<{ id: 'all' | ProductCategory; label: string }> = [
  { id: 'all', label: 'All Products' },
  { id: 'business', label: 'Business Management' },
  { id: 'restaurant-retail', label: 'Restaurant & Retail' },
  { id: 'creative-studio', label: 'Creative & Studio' },
  { id: 'productivity', label: 'Productivity' }
]

export const statusLabels: Record<ProductStatus, string> = {
  available: 'Available',
  'early-access': 'Early access',
  'coming-soon': 'Coming soon'
}

// Statuses/categories below are working copy — see the directory section's
// own on-page note. [CONFIRM: real launch status of each product]
export const products: Product[] = [
  {
    id: 'smart-store',
    number: '01',
    name: 'Smart Store',
    description: 'POS, sales, inventory, and business management.',
    categories: ['business', 'restaurant-retail'],
    status: 'available',
    features: [
      'Fast checkout and POS',
      'Live inventory and low-stock alerts',
      'Orders, customers and staff',
      'Sales reports'
    ],
    href: '/products/nexstack-pos'
  },
  {
    id: 'menu',
    number: '02',
    name: 'Nexstack Menu',
    description: 'Digital QR menus for restaurants and cafés.',
    categories: ['restaurant-retail'],
    status: 'available',
    features: ['QR code menus', 'Live price editing', 'No app required'],
    href: '/#menu'
  },
  {
    id: 'photo-studio',
    number: '03',
    name: 'Photo Studio',
    description: 'Photography studio and booking management.',
    categories: ['creative-studio', 'business'],
    status: 'early-access',
    features: ['Online booking', 'Customer records', 'Studio and room scheduling'],
    href: '/products/studio-management'
  },
  {
    id: 'future',
    number: '04',
    name: 'Future Products',
    description: 'Additional products as they become available.',
    categories: ['productivity'],
    status: 'coming-soon',
    features: [],
    href: '/solutions#inquiry'
  }
]
