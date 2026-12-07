import { resourceCategories, type ResourceSummary } from '#shared/utils/resourcesSchema'

const VISIBLE_BATCH = 12

// Drives the "All posts" section's category tabs, search box and "Load
// more" button, synced to the URL query string (?category=guides&q=pos) so
// a filtered view is a real, linkable/bookmarkable URL. Rows are never
// unmounted (same reasoning as the Products page's directory list, see
// NxDirectoryRow) — `rows` always has one entry per post, in original date
// order, each flagged `visible`; the component collapses non-visible rows
// via CSS max-height/opacity transitions instead of v-if/v-for removal.
export function useResourceFilters(posts: Ref<ResourceSummary[]>) {
  const route = useRoute()

  const validCategory = (value: unknown) =>
    typeof value === 'string' && (resourceCategories as readonly string[]).includes(value)
      ? value
      : 'all'

  const category = ref<string>(validCategory(route.query.category))
  const search = ref<string>(typeof route.query.q === 'string' ? route.query.q : '')
  const visibleCount = ref(VISIBLE_BATCH)

  watch(
    () => route.query,
    (query) => {
      category.value = validCategory(query.category)
      search.value = typeof query.q === 'string' ? query.q : ''
    }
  )

  watch([category, search], ([newCategory, newSearch]) => {
    visibleCount.value = VISIBLE_BATCH
    if (!import.meta.client) return

    // Deliberately NOT router.replace() — that's a real Vue Router
    // navigation, which runs this site's global scrollBehavior
    // (router.options.ts) and jumps the page back to the top every time a
    // filter changes, even though the user never left this section.
    // history.replaceState only updates the address bar (still linkable/
    // bookmarkable) without triggering any navigation/scroll side effects.
    const params = new URLSearchParams()
    if (newCategory !== 'all') params.set('category', newCategory)
    if (newSearch) params.set('q', newSearch)
    const queryString = params.toString()
    const url = `${route.path}${queryString ? `?${queryString}` : ''}`
    history.replaceState(history.state, '', url)
  })

  function matchesFilter(post: ResourceSummary): boolean {
    const matchesCategory = category.value === 'all' || post.category === category.value
    const term = search.value.trim().toLowerCase()
    const matchesSearch =
      !term ||
      post.title.toLowerCase().includes(term) ||
      post.excerpt.toLowerCase().includes(term) ||
      post.category.toLowerCase().includes(term)
    return matchesCategory && matchesSearch
  }

  const rows = computed(() => {
    let shownSoFar = 0
    return posts.value.map((post) => {
      const matches = matchesFilter(post)
      const visible = matches && shownSoFar < visibleCount.value
      if (visible) shownSoFar++
      return { post, visible, matches }
    })
  })

  const matchingCount = computed(() => rows.value.filter((r) => r.matches).length)
  const hasMore = computed(() => matchingCount.value > visibleCount.value)

  function loadMore() {
    visibleCount.value += VISIBLE_BATCH
  }

  function reset() {
    category.value = 'all'
    search.value = ''
  }

  return { category, search, rows, matchingCount, hasMore, loadMore, reset }
}
