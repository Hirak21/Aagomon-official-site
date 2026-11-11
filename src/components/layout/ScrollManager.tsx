import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scrolls to the hash target on navigation, or to the top of the page
 * when navigating between routes. Respects reduced-motion via CSS.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // Wait for the target section to render, then scroll to it.
      let attempts = 0
      const tryScroll = () => {
        const el = document.getElementById(hash.slice(1))
        if (el) {
          el.scrollIntoView({ block: 'start' })
          return
        }
        if (attempts++ < 10) {
          window.setTimeout(tryScroll, 60)
        }
      }
      tryScroll()
      return
    }
    window.scrollTo({ top: 0, left: 0 })
  }, [pathname, hash])

  return null
}
