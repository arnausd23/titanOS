import {
  type Artwork,
  type ContentFeedResponse,
  type ContentItem,
  type RawContentItem,
} from '@/types/content'

export const TITANOS_CONTENTS_ENDPOINT =
  'https://eu.acc01.titanos.tv/v1/genres/1/contents?market=es&device=tv&locale=es&page=1&per_page=50&type=movie'

const ensureArray = <T>(value?: T | T[]): T[] => {
  if (value === undefined || value === null) return []
  return Array.isArray(value) ? value : [value]
}

const artworkToUrl = (artwork?: Artwork | Artwork[] | string): string | null => {
  const candidates = ensureArray(artwork)
  for (const candidate of candidates) {
    if (!candidate) continue
    if (typeof candidate === 'string') {
      const trimmed = candidate.trim()
      if (trimmed) {
        return trimmed
      }
      continue
    }
    const maybeUrl =
      (typeof candidate.url === 'string' && candidate.url.trim()) ||
      (typeof candidate.path === 'string' && candidate.path.trim()) ||
      (typeof candidate.source === 'string' && candidate.source.trim())
    if (maybeUrl) {
      return maybeUrl
    }
  }
  return null
}

const mapContentItem = (item: RawContentItem): ContentItem => {
  const artworkUrl = artworkToUrl(item.images?.artwork_portrait) ?? ''

  const title =
    (typeof item.title === 'string' && item.title.trim()) ||
    (typeof item.name === 'string' && item.name.trim()) ||
    'Untitled'

  const description =
    (typeof item.short_description === 'string' && item.short_description.trim()) ||
    (typeof item.synopsis === 'string' && item.synopsis.trim()) ||
    undefined

  const mediaType = typeof item.type === 'string' && item.type.trim() ? item.type.trim() : undefined
  const year = typeof item.year === 'number' ? item.year : undefined
  const durationInSeconds = typeof item.duration_in_seconds === 'number' ? item.duration_in_seconds : undefined
  const genres =
    Array.isArray(item.genres) && item.genres.length > 0
      ? item.genres
          .map((genre) => (typeof genre.name === 'string' ? genre.name.trim() : undefined))
          .filter((name): name is string => Boolean(name))
      : []

  return {
    id: item.id,
    title,
    description,
    artworkUrl,
    mediaType,
    year,
    durationInSeconds,
    genres,
  }
}

const extractDataArray = (payload: ContentFeedResponse): RawContentItem[] => {
  if (Array.isArray(payload.data)) {
    return payload.data
  }
  if (Array.isArray(payload.contents)) {
    return payload.contents
  }
  if (Array.isArray(payload.collection)) {
    return payload.collection
  }
  return []
}

export async function fetchContents(signal?: AbortSignal): Promise<ContentItem[]> {
  const response = await fetch(TITANOS_CONTENTS_ENDPOINT, {
    headers: {
      accept: 'application/json',
    },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch contents (status ${response.status})`)
  }

  const payload = (await response.json()) as ContentFeedResponse
  return extractDataArray(payload).map(mapContentItem)
}

