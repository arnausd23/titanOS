import { act } from '@testing-library/react'

import { useContentsStore } from '@/store/contentsStore'
import type { ContentItem } from '@/types/content'

jest.mock('@/services/contents', () => ({
  fetchContents: jest.fn(),
}))

const { fetchContents } = jest.requireMock('@/services/contents') as {
  fetchContents: jest.MockedFunction<typeof import('../services/contents').fetchContents>
}

const resetStore = () => {
  useContentsStore.setState({
    items: [],
    focusIndex: 0,
    status: 'idle',
    error: null,
  })
}

describe('useContentsStore', () => {
  beforeEach(() => {
    resetStore()
    fetchContents.mockReset()
  })

  it('loads catalog data successfully', async () => {
    const mockedItems: ContentItem[] = [
      { id: 'a', title: 'Item A', artworkUrl: 'https://example.com/a.jpg' },
      { id: 'b', title: 'Item B', artworkUrl: 'https://example.com/b.jpg' },
    ]
    fetchContents.mockResolvedValue(mockedItems)

    await act(async () => {
      await useContentsStore.getState().loadContents()
    })

    const state = useContentsStore.getState()
    expect(state.items).toEqual(mockedItems)
    expect(state.focusIndex).toBe(0)
    expect(state.status).toBe('success')
    expect(state.error).toBeNull()
  })

  it('stores an error when loading fails', async () => {
    fetchContents.mockRejectedValue(new Error('Network failure'))

    await act(async () => {
      await useContentsStore.getState().loadContents()
    })

    const state = useContentsStore.getState()
    expect(state.items).toEqual([])
    expect(state.status).toBe('error')
    expect(state.error).toMatch(/network failure/i)
  })

  it('clamps focus index updates', () => {
    useContentsStore.setState({
      items: [
        { id: '1', title: 'One', artworkUrl: '' },
        { id: '2', title: 'Two', artworkUrl: '' },
      ],
      focusIndex: 0,
      status: 'success',
      error: null,
    })

    useContentsStore.getState().setFocus(10)
    expect(useContentsStore.getState().focusIndex).toBe(1)

    useContentsStore.getState().setFocus(-5)
    expect(useContentsStore.getState().focusIndex).toBe(0)
  })

  it('navigates left and right within bounds', () => {
    useContentsStore.setState({
      items: [
        { id: '1', title: 'One', artworkUrl: '' },
        { id: '2', title: 'Two', artworkUrl: '' },
        { id: '3', title: 'Three', artworkUrl: '' },
      ],
      focusIndex: 1,
      status: 'success',
      error: null,
    })

    useContentsStore.getState().moveRight()
    expect(useContentsStore.getState().focusIndex).toBe(2)

    useContentsStore.getState().moveRight()
    expect(useContentsStore.getState().focusIndex).toBe(2)

    useContentsStore.getState().moveLeft()
    useContentsStore.getState().moveLeft()
    expect(useContentsStore.getState().focusIndex).toBe(0)
  })
})

