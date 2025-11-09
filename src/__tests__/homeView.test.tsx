import { act, render, screen } from '@testing-library/react'

import { CARD_WIDTH } from '@/components/ContentCard'
import { CARD_GAP } from '@/components/HorizontalList'
import { HomeView } from '@/pages/HomeView'
import { useContentsStore } from '@/store/contentsStore'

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

describe('HomeView keyboard navigation', () => {
  beforeEach(() => {
    resetStore()
    fetchContents.mockReset()
  })

  it('shifts the list when navigating with arrow keys', async () => {
    fetchContents.mockResolvedValue(
      ['Alpha', 'Beta', 'Gamma'].map((title, index) => ({
        id: `${index}`,
        title,
        artworkUrl: `https://example.com/${title}.jpg`,
        description: `${title} description`,
        genres: [],
      })),
    )

    render(<HomeView />)

    const alphaImages = await screen.findAllByAltText('Alpha')
    expect(alphaImages.length).toBeGreaterThan(0)

    const list = screen.getByTestId('horizontal-list')
    expect(list).toHaveStyle('transform: translateX(-0px)')

    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
    })

    const expectedOffset = -(CARD_WIDTH + CARD_GAP)
    expect(list).toHaveStyle(`transform: translateX(${expectedOffset}px)`)

    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }))
    })

    expect(list).toHaveStyle('transform: translateX(-0px)')
  })
})

