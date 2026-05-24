'use client'

import { useRef, useEffect } from 'react'

interface MagnetOptions {
  strength?: number
  ease?: number
}

export function useMagnet<T extends HTMLElement>(options: MagnetOptions = {}) {
  const { strength = 0.4, ease = 0.2 } = options
  const ref = useRef<T>(null)
  const animFrame = useRef<number | undefined>(undefined)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const onMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const distX = e.clientX - centerX
      const distY = e.clientY - centerY
      const distance = Math.sqrt(distX ** 2 + distY ** 2)
      const threshold = Math.max(rect.width, rect.height) * 1.5

      if (distance < threshold) {
        target.current = {
          x: distX * strength,
          y: distY * strength,
        }
      } else {
        target.current = { x: 0, y: 0 }
      }
    }

    const onMouseLeave = () => {
      target.current = { x: 0, y: 0 }
    }

    const animate = () => {
      current.current.x += (target.current.x - current.current.x) * ease
      current.current.y += (target.current.y - current.current.y) * ease
      if (el) {
        el.style.transform = `translate(${current.current.x}px, ${current.current.y}px)`
      }
      animFrame.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMouseMove)
    el.addEventListener('mouseleave', onMouseLeave)
    animFrame.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      el.removeEventListener('mouseleave', onMouseLeave)
      if (animFrame.current) cancelAnimationFrame(animFrame.current)
    }
  }, [strength, ease])

  return ref
}
