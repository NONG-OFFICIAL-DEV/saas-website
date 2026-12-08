// app/composables/useNavSections.ts
import type { NavSection } from '~/types'

// Drives the "Platform ▼ / Solutions ▼ / Resources / About" nav
// structure from real CMS data (products, solutions) instead of a hardcoded
// list — adding a new product or solution just means a new row in the CMS,
// no nav code changes. Shared by the desktop mega-menu and the mobile drawer
// so both stay in sync automatically.
//
// Resources was a dropdown (Documentation/Help Center/Blog) before those
// pages were removed — it's a plain link to the standalone Resources page
// now that it has no sub-items left.
//
// Product detail pages (/products/[slug]) were removed — every product now
// just scrolls to its own section on the Home page instead, same as Menu
// already did before this (Menu has never had a dedicated detail page).
const PRODUCT_ANCHORS: Record<string, string> = {
  'nexstack-pos': '/#store',
  'studio-management': '/#studio'
}

export function useNavSections() {
  const { t } = useI18n()
  const productsStore = useProductsStore()
  const solutionsStore = useSolutionsStore()

  onMounted(() => {
    productsStore.fetchProducts()
    solutionsStore.fetchSolutions()
  })

  const sections = computed<NavSection[]>(() => [
    {
      key: 'platform',
      type: 'dropdown',
      label: t('menu.platform'),
      items: productsStore.products.map((p) => ({
        label: p.name,
        description: p.tagline,
        to: PRODUCT_ANCHORS[p.slug] ?? '/products'
      })),
      viewAllLabel: t('button.view_all_products'),
      viewAllTo: '/products'
    },
    {
      key: 'solutions',
      type: 'dropdown',
      label: t('menu.solutions'),
      items: solutionsStore.solutions.map((s) => ({
        label: s.name,
        description: s.tagline,
        icon: s.icon,
        to: `/solutions/${s.slug}`
      })),
      viewAllLabel: t('menu.view_all_solutions'),
      viewAllTo: '/solutions'
    },
    {
      key: 'resources',
      type: 'link',
      label: t('menu.resources'),
      to: '/resources'
    },
    {
      key: 'about',
      type: 'link',
      label: t('menu.about'),
      to: '/about'
    }
  ])

  return { sections }
}
