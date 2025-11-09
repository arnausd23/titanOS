export interface Artwork {
  url?: string | null
  path?: string | null
  source?: string | null
  [key: string]: unknown
}

export interface ContentImageCollection {
  artwork_portrait?: Artwork | Artwork[] | string
  [key: string]: unknown
}

export interface RawGenre {
  id?: number
  code?: string
  name?: string
  [key: string]: unknown
}

export interface RawContentItem {
  id: string
  title?: string
  name?: string
  short_description?: string
  synopsis?: string
  type?: string
  year?: number
  duration_in_seconds?: number
  genres?: RawGenre[]
  images?: ContentImageCollection
  [key: string]: unknown
}

export interface ContentFeedResponse {
  data?: RawContentItem[]
  contents?: RawContentItem[]
  collection?: RawContentItem[]
  [key: string]: unknown
}

export interface ContentItem {
  id: string
  title: string
  description?: string
  artworkUrl: string
  mediaType?: string
  year?: number
  durationInSeconds?: number
  genres: string[]
}


