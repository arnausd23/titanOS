import { create } from 'zustand'

import { fetchContents } from '@/services/contents'
import type { ContentItem } from '@/types/content'

type RequestState = 'idle' | 'loading' | 'success' | 'error'

interface ContentsState {
  items: ContentItem[]
  focusIndex: number
  status: RequestState
  error: string | null
  loadContents: () => Promise<void>
  setFocus: (index: number) => void
  moveLeft: () => void
  moveRight: () => void
}

const clampIndex = (index: number, maxExclusive: number) => {
  if (maxExclusive <= 0) return 0
  if (index < 0) return 0
  if (index >= maxExclusive) return maxExclusive - 1
  return index
}

export const useContentsStore = create<ContentsState>((set, get) => ({
  items: [],
  focusIndex: 0,
  status: 'idle',
  error: null,
  async loadContents() {
    if (get().status === 'loading') {
      return
    }

    set({ status: 'loading', error: null })

    try {
      const items = await fetchContents()
      set({
        items,
        focusIndex: 0,
        status: 'success',
      })
    } catch (error) {
      set({
        items: [],
        focusIndex: 0,
        status: 'error',
        error: error instanceof Error ? error.message : 'Unknown error',
      })
    }
  },
  setFocus(index) {
    set((state) => ({
      focusIndex: clampIndex(index, state.items.length),
    }))
  },
  moveLeft() {
    const { focusIndex } = get()
    set({ focusIndex: clampIndex(focusIndex - 1, get().items.length) })
  },
  moveRight() {
    const { focusIndex, items } = get()
    set({ focusIndex: clampIndex(focusIndex + 1, items.length) })
  },
}))


