import { useState, useEffect } from 'react'

export default function useMousePosition() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (isMobile) return // Disable mouse tracking on mobile

    let rafId = null
    let last = 0
    let pending = null
    let visible = true

    const onVisibility = () => {
      visible = !document.hidden
    }

    const loop = () => {
      if (!visible || !pending) {
        rafId = requestAnimationFrame(loop)
        return
      }
      const now = performance.now()
      if (now - last < 16) { // ~60fps
        rafId = requestAnimationFrame(loop)
        return
      }
      last = now
      const { clientX, clientY } = pending
      pending = null

      const centerX = window.innerWidth / 2
      const centerY = window.innerHeight / 2
      const deltaX = clientX - centerX
      const deltaY = clientY - centerY

      const normalizedX = deltaX / centerX
      const normalizedY = deltaY / centerY

      // deadzone to avoid tiny updates
      if (Math.abs(normalizedX) + Math.abs(normalizedY) < 0.02) {
        rafId = requestAnimationFrame(loop)
        return
      }

      setMousePosition({
        x: deltaX / 30,
        y: deltaY / 30,
        normalizedX,
        normalizedY
      })

      rafId = requestAnimationFrame(loop)
    }

    const handleMouseMove = (e) => {
      pending = e
    }

    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    rafId = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('visibilitychange', onVisibility)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [isMobile])

  return { mousePosition, isMobile }
}
