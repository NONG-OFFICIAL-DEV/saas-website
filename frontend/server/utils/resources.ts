import matter from 'gray-matter'
import {
  resourceFrontmatterSchema,
  type ResourceFrontmatter,
  type ResourceSummary
} from '#shared/utils/resourcesSchema'

// Resources (blog) content lives as plain markdown files in
// `content/resources/*.md`, shipped as a Nitro server asset (see
// nuxt.config.ts `nitro.serverAssets`) rather than read via raw fs paths —
// that's what makes this work identically in dev and in the built
// `.output` server, which doesn't carry arbitrary source-tree files along
// unless Nitro is told to bundle them.
//
// There's no article page — posts only ever appear as rows in the listing,
// which expand in place to show a short preview snippet. So this file only
// needs to produce summaries (including that preview snippet), never a
// fully rendered HTML body or a table of contents.

function estimateReadingTime(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

const PREVIEW_MAX_LENGTH = 220

// The seed posts' first paragraph is always an italic "sample content"
// authoring note (see content/resources/*.md) — skip it and any other
// pure-italic note, so the preview snippet is the first real paragraph.
function extractPreview(body: string): string {
  const paragraphs = body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)

  const firstReal = paragraphs.find((p) => !/^\*[^*]+\*$/.test(p)) ?? paragraphs[0] ?? ''

  const plainText = firstReal
    .replace(/^#+\s*/, '')
    .replace(/[*_`]/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .trim()

  if (plainText.length <= PREVIEW_MAX_LENGTH) return plainText
  return `${plainText.slice(0, PREVIEW_MAX_LENGTH).trimEnd()}…`
}

interface RawResourceFile {
  frontmatter: ResourceFrontmatter
  body: string
}

async function readRawResourceFiles(): Promise<RawResourceFile[]> {
  const storage = useStorage('assets:resources')
  const keys = await storage.getKeys()
  const files: RawResourceFile[] = []

  for (const key of keys.filter((k) => k.endsWith('.md'))) {
    const raw = await storage.getItem<string>(key)
    if (!raw) continue
    const { data, content } = matter(raw)
    const parsed = resourceFrontmatterSchema.safeParse(data)
    if (!parsed.success) {
      // eslint-disable-next-line no-console
      console.warn(`[resources] skipping ${key}: invalid frontmatter`, parsed.error.flatten())
      continue
    }
    files.push({ frontmatter: parsed.data, body: content })
  }

  return files
}

function toSummary(frontmatter: ResourceFrontmatter, body: string): ResourceSummary {
  return {
    ...frontmatter,
    readingTime: frontmatter.readingTime ?? estimateReadingTime(body),
    preview: extractPreview(body)
  }
}

export async function getAllResourcePosts(): Promise<ResourceSummary[]> {
  const files = await readRawResourceFiles()
  return files
    .map(({ frontmatter, body }) => toSummary(frontmatter, body))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}
