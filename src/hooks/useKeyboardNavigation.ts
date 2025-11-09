import { useEffect } from 'react'

interface KeyboardNavigationOptions {
  onLeft: () => void
  onRight: () => void
  enabled?: boolean
}

export function useKeyboardNavigation({
  onLeft,
  onRight,
  enabled = true,
}: KeyboardNavigationOptions) {
  useEffect(() => {
    if (!enabled) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onLeft()
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onRight()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [enabled, onLeft, onRight])
}


