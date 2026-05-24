'use client'

import { useEffect, useRef, useState } from 'react'
import { lerp } from '@/lib/utils'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const mouse = useRef({ x: 0, y: 0 })
  const dotPos = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const animFrame = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
    }

    const onDown = () => setIsClicking(true)
    const onUp = () => setIsClicking(false)

    const onEnterInteractive = () => setIsHovering(true)
    const onLeaveInteractive = () => setIsHovering(false)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    const interactives = document.querySelectorAll(
      'a, button, [data-cursor-hover], input, textarea, [role="button"]'
    )
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onEnterInteractive)
      el.addEventListener('mouseleave', onLeaveInteractive)
    })

    const animate = () => {
      const dot = dotRef.current
      const ring = ringRef.current

      if (dot && ring) {
        dotPos.current.x = lerp(dotPos.current.x, mouse.current.x, 0.8)
        dotPos.current.y = lerp(dotPos.current.y, mouse.current.y, 0.8)
        ringPos.current.x = lerp(ringPos.current.x, mouse.current.x, 0.12)
        ringPos.current.y = lerp(ringPos.current.y, mouse.current.y, 0.12)

        const dotSize = isClicking ? 6 : isHovering ? 6 : 10
        const ringSize = isClicking ? 30 : isHovering ? 60 : 40

        dot.style.transform = `translate(${dotPos.current.x - dotSize / 2}px, ${dotPos.current.y - dotSize / 2}px)`
        dot.style.width = `${dotSize}px`
        dot.style.height = `${dotSize}px`
        dot.style.opacity = isHovering ? '0.6' : '1'

        ring.style.transform = `translate(${ringPos.current.x - ringSize / 2}px, ${ringPos.current.y - ringSize / 2}px)`
        ring.style.width = `${ringSize}px`
        ring.style.height = `${ringSize}px`
        ring.style.borderColor = isHovering
          ? 'rgba(201,168,118,0.7)'
          : 'rgba(201,168,118,0.35)'
      }

      animFrame.current = requestAnimationFrame(animate)
    }

    animFrame.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterInteractive)
        el.removeEventListener('mouseleave', onLeaveInteractive)
      })
      if (animFrame.current) cancelAnimationFrame(animFrame.current)
    }
  }, [isHovering, isClicking])

  return (
    <>
      <div
        ref={dotRef}
        className="cursor-dot"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(circle, #F2DDB0, #C9A876)',
          boxShadow: '0 0 12px rgba(201,168,118,0.6)',
          transition: 'width 0.15s ease, height 0.15s ease, opacity 0.15s ease',
        }}
      />
      <div
        ref={ringRef}
        className="cursor-ring"
        aria-hidden="true"
        style={{
          transition: 'width 0.3s cubic-bezier(0.34,1.56,0.64,1), height 0.3s cubic-bezier(0.34,1.56,0.64,1), border-color 0.2s ease',
        }}
      />
    </>
  )
}
