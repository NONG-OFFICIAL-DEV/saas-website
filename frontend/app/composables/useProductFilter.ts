import { computed, ref } from 'vue'
import {
  categoryLabels,
  products,
  type Product,
  type ProductCategory
} from '~/config/products'

export type AvailabilityFilter = 'all' | 'available-now' | 'coming-soon'
export type SortOption = 'featured' | 'az'

/**
 * Holds the All Products directory's filter/sort/search state and derives
 * the per-row result. Rows are never removed from the list — the caller
 * renders every product always and uses `visible`/`order` to animate/sort
 * via CSS (max-height collapse + `order`), per the "do not unmount rows"
 * requirement — so filtering never breaks focus/scroll position.
 */
export function useProductFilter() {
  const { t } = useI18n()
  const category = ref<'all' | ProductCategory>('all')
  const availability = ref<AvailabilityFilter>('all')
  const search = ref('')
  const sort = ref<SortOption>('featured')

  function matches(product: Product) {
    if (category.value !== 'all' && !product.categories.includes(category.value)) {
      return false
    }
    if (availability.value === 'available-now' && product.status === 'coming-soon') {
      return false
    }
    if (availability.value === 'coming-soon' && product.status !== 'coming-soon') {
      return false
    }
    const query = search.value.trim().toLowerCase()
    if (query) {
      const haystack = [
        product.name,
        t(product.description),
        ...product.categories.map((c) => t(categoryLabels[c]))
      ]
        .join(' ')
        .toLowerCase()
      if (!haystack.includes(query)) return false
    }
    return true
  }

  const sortedIds = computed(() => {
    const list = [...products]
    if (sort.value === 'az') {
      list.sort((a, b) => a.name.localeCompare(b.name))
    } else {
      list.sort((a, b) => a.number.localeCompare(b.number))
    }
    return new Map(list.map((p, index) => [p.id, index]))
  })

  const rows = computed(() =>
    products.map((product) => ({
      product,
      visible: matches(product),
      order: sortedIds.value.get(product.id) ?? 0
    }))
  )

  const visibleCount = computed(() => rows.value.filter((row) => row.visible).length)
  const hasResults = computed(() => visibleCount.value > 0)

  function categoryCount(id: string) {
    if (id === 'all') return products.length
    return products.filter((p) => p.categories.includes(id as ProductCategory)).length
  }

  function reset() {
    category.value = 'all'
    availability.value = 'all'
    search.value = ''
    sort.value = 'featured'
  }

  return {
    category,
    availability,
    search,
    sort,
    rows,
    visibleCount,
    hasResults,
    categoryCount,
    reset
  }
}
