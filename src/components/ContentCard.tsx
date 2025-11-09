import { memo, useEffect, useMemo, useRef } from 'react'

import type { ContentItem } from '@/types/content'

export const CARD_WIDTH = 240

interface ContentCardProps {
  item: ContentItem
  isActive: boolean
  shouldFocus: boolean
  onSelect?: () => void
}

export const ContentCard = memo(function ContentCard({
  item,
  isActive,
  shouldFocus,
  onSelect,
}: ContentCardProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const genres = useMemo(() => (Array.isArray(item.genres) ? item.genres : []), [item.genres])

  const metaParts = useMemo(() => {
    const parts: string[] = []
    if (item.mediaType) {
      parts.push(item.mediaType.replace(/_/g, ' '))
    }
    if (item.year) {
      parts.push(item.year.toString())
    }
    if (item.durationInSeconds) {
      const minutes = Math.round(item.durationInSeconds / 60)
      if (minutes < 60) {
        parts.push(`${minutes} min`)
      } else {
        const hours = Math.floor(minutes / 60)
        const remainingMinutes = minutes % 60
        parts.push(`${hours}h ${remainingMinutes}m`)
      }
    }
    return parts
  }, [item.durationInSeconds, item.mediaType, item.year])

  useEffect(() => {
    if (shouldFocus && buttonRef.current) {
      buttonRef.current.focus({ preventScroll: true })
    }
  }, [shouldFocus])

  const sizeClasses = isActive
    ? 'tile-min-h tile-width-active'
    : 'tile-min-h-compact tile-width-base'

  const frameClasses = isActive
    ? 'tile-frame-active border-white shadow-[0_18px_40px_rgba(0,0,0,0.55)]'
    : 'tile-frame-compact border-transparent'

  return (
    <button
      type="button"
      tabIndex={isActive ? 0 : -1}
      data-active={isActive}
      ref={buttonRef}
      onClick={onSelect}
      className={`group relative flex flex-col gap-4 bg-transparent text-left text-white focus:outline-none ${sizeClasses}`}
    >
      <div
        className={`relative w-full overflow-hidden rounded-2xl border-2 border-transparent ${frameClasses}`}
      >
        {item.artworkUrl ? (
          <>
            <img
              src={item.artworkUrl}
              alt={item.title}
              className={`h-full w-full object-cover transition-opacity duration-300 ease-out ${
                isActive ? 'opacity-0' : 'opacity-100'
              }`}
              loading="lazy"
            />
            <img
              src={item.artworkUrl}
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-cover scale-[1.08] transition-opacity duration-300 ease-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
              loading="lazy"
            />
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface to-surface/60 text-neutral-500">
            No artwork
          </div>
        )}
      </div>

      <div
        className={`space-y-2 text-left text-neutral-200 transition-opacity duration-200 ease-out ${
          isActive ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <h3 className="text-lg font-semibold text-white">{item.title}</h3>
        {metaParts.length > 0 ? (
          <p className="text-xs uppercase tracking-wide text-neutral-400">{metaParts.join(' • ')}</p>
        ) : null}
        {genres.length > 0 ? (
          <p className="text-xs text-neutral-400">{genres.slice(0, 3).join(' • ')}</p>
        ) : null}
        {item.description ? (
          <p className="line-clamp-3 text-xs leading-relaxed text-neutral-300">{item.description}</p>
        ) : null}
      </div>
    </button>
  )
})


