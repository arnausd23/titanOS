import { useEffect } from 'react'

import { HorizontalList } from '@/components/HorizontalList'
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation'
import { useContentsStore } from '@/store/contentsStore'

const LOADING_SKELETON_COUNT = 6

export function HomeView() {
  const items = useContentsStore((state) => state.items)
  const focusIndex = useContentsStore((state) => state.focusIndex)
  const status = useContentsStore((state) => state.status)
  const error = useContentsStore((state) => state.error)
  const loadContents = useContentsStore((state) => state.loadContents)
  const setFocus = useContentsStore((state) => state.setFocus)
  const moveLeft = useContentsStore((state) => state.moveLeft)
  const moveRight = useContentsStore((state) => state.moveRight)

  useEffect(() => {
    if (status === 'idle') {
      void loadContents()
    }
  }, [loadContents, status])

  useKeyboardNavigation({
    onLeft: moveLeft,
    onRight: moveRight,
    enabled: items.length > 0,
  })

  return (
    <main className="flex min-h-screen flex-col gap-10 bg-background px-10 pb-16 pt-12 text-neutral-100 overflow-hidden">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Arnau Silvestre</p>
        <h1 className="text-4xl font-semibold text-white">TitanOS movies catalog</h1>
        <p className="max-w-xl text-sm text-neutral-400">
          Interact with the list with the left and right arrow keys or with the mouse. The focused item is always visible at the first position.
        </p>
      </header>

      <section className="space-y-6">
        {status === 'loading' ? (
          <div className="overflow-hidden">
            <div className="flex gap-4">
              {Array.from({ length: LOADING_SKELETON_COUNT }).map((_, index) => (
                <div
                  key={`skeleton-${index}`}
                  className="tile-min-h tile-width-base animate-pulse rounded-2xl bg-surface/60"
                />
              ))}
            </div>
          </div>
        ) : null}

        {status === 'error' ? (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-6 py-4 text-sm text-red-200">
            <p>We couldn&apos;t load the catalog right now.</p>
            {error ? <p className="mt-1 text-xs text-red-300/90">{error}</p> : null}
          </div>
        ) : null}

        {items.length > 0 ? (
          <HorizontalList
            items={items}
            focusIndex={focusIndex}
            onItemSelect={setFocus}
          />
        ) : null}

        {status === 'success' && items.length === 0 ? (
          <p className="text-sm text-neutral-400">No titles available at the moment. Please try again later.</p>
        ) : null}
      </section>
    </main>
  )
}


