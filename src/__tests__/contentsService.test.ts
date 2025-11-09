import { fetchContents, TITANOS_CONTENTS_ENDPOINT } from '@/services/contents'

describe('fetchContents service', () => {
  beforeEach(() => {
    global.fetch = jest.fn() as unknown as typeof fetch
  })

  afterEach(() => {
    jest.resetAllMocks()
  })

  it('requests the TitanOS API and normalizes the payload', async () => {
    const mockResponse = {
      ok: true,
      json: async () => ({
        collection: [
          {
            id: 'x1',
            title: 'Example movie',
            images: {
              artwork_portrait: {
                url: 'https://example.com/artwork.jpg',
              },
            },
            short_description: 'Description',
          },
        ],
      }),
    }

    const fetchMock = global.fetch as unknown as jest.Mock
    fetchMock.mockResolvedValue(mockResponse)

    const results = await fetchContents()

    expect(fetchMock).toHaveBeenCalledWith(
      TITANOS_CONTENTS_ENDPOINT,
      expect.objectContaining({
        headers: { accept: 'application/json' },
      }),
    )

    expect(results).toMatchObject([
      {
        id: 'x1',
        title: 'Example movie',
        description: 'Description',
        artworkUrl: 'https://example.com/artwork.jpg',
      },
    ])
  })

  it('supports artwork URLs delivered as strings', async () => {
    const mockResponse = {
      ok: true,
      json: async () => ({
        collection: [
          {
            id: 's1',
            title: 'String artwork',
            images: {
              artwork_portrait: 'https://example.com/string-artwork.jpg',
            },
          },
        ],
      }),
    }

    const fetchMock = global.fetch as unknown as jest.Mock
    fetchMock.mockResolvedValue(mockResponse)

    const results = await fetchContents()

    expect(results[0]?.artworkUrl).toBe('https://example.com/string-artwork.jpg')
  })

  it('throws an error when the request fails', async () => {
    const mockResponse = {
      ok: false,
      status: 500,
    }

    const fetchMock = global.fetch as unknown as jest.Mock
    fetchMock.mockResolvedValue(mockResponse)

    await expect(fetchContents()).rejects.toThrow(/status 500/)
  })
})

