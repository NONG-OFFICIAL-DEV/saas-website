import { resourceCategories } from '#shared/utils/resourcesSchema'

// Listing-page payload: every post summary (no rendered HTML — the listing
// page never needs full article bodies) plus a per-category count for the
// CategoryTabs' mono counters.
export default defineEventHandler(async () => {
  const posts = await getAllResourcePosts()

  const counts: Record<string, number> = { all: posts.length }
  for (const category of resourceCategories) {
    counts[category] = posts.filter((post) => post.category === category).length
  }

  return { posts, counts }
})
