'use client'

import { useEffect, useRef, type ReactNode } from 'react'

// Keep in sync with the media query around `.spotlight` in global.css.
const QUERY =
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

export function Spotlight({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia(QUERY).matches) return

    let x = 0
    let y = 0
    let active = false
    let frame = 0

    // The mask is positioned relative to the wrapper, which moves as the page
    // scrolls, so convert viewport coordinates on every paint.
    const paint = () => {
      frame = 0
      if (!active) return
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--spotlight-x', `${x - rect.left}px`)
      el.style.setProperty('--spotlight-y', `${y - rect.top}px`)
      el.classList.add('spotlight-on')
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      x = e.clientX
      y = e.clientY
      active = true
      schedule()
    }
    const onLeave = (e: MouseEvent) => {
      if (e.relatedTarget) return
      active = false
      el.classList.remove('spotlight-on')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', schedule, { passive: true })
    document.addEventListener('mouseout', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', schedule)
      document.removeEventListener('mouseout', onLeave)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={ref} className="spotlight">
      {children}
    </div>
  )
}
