import { useMemo } from 'react'

import type { ContentItem } from '@/types/content'

import { CARD_WIDTH, ContentCard } from './ContentCard'

export const CARD_GAP = 16

interface HorizontalListProps {
  items: ContentItem[]
  focusIndex: number
  onItemSelect?: (index: number) => void
}

export function HorizontalList({ items, focusIndex, onItemSelect }: HorizontalListProps) {
  const totalItems = items.length

  const clampedFocusIndex = useMemo(() => {
    if (!totalItems) return 0
    if (focusIndex < 0) return 0
    if (focusIndex >= totalItems) return totalItems - 1
    return focusIndex
  }, [focusIndex, totalItems])

  const translateX = useMemo(() => {
    const offset = clampedFocusIndex * (CARD_WIDTH + CARD_GAP)
    return `translateX(-${offset}px)`
  }, [clampedFocusIndex])

  return (
    <div className="relative" aria-live="polite">
      <ul
        data-testid="horizontal-list"
        className="flex items-start gap-4 transition-transform duration-300 ease-focus-slide"
        style={{ transform: translateX }}
        role="list"
      >
        {items.map((item, index) => (
          <li key={item.id} role="listitem">
            <ContentCard
              item={item}
              isActive={index === clampedFocusIndex}
              shouldFocus={index === clampedFocusIndex}
              onSelect={onItemSelect ? () => onItemSelect(index) : undefined}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

