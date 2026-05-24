'use client'

import { useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'

interface MarqueeProps {
  children: React.ReactNode
  speed?: number
  direction?: 'left' | 'right'
  className?: string
  pauseOnHover?: boolean
}

export default function Marquee({
  children,
  speed = 40,
  direction = 'left',
  className,
  pauseOnHover = true,
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const posRef = useRef(0)
  const isPausedRef = useRef(false)
  const animRef = useRef<number | undefined>(undefined)
  const lastTimeRef = useRef<number>(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const singleWidth = track.scrollWidth / 2

    const animate = (timestamp: number) => {
      if (!isPausedRef.current) {
        const delta = timestamp - lastTimeRef.current
        const px = (speed / 60) * (delta / 16.67)
        posRef.current += direction === 'left' ? px : -px
        if (direction === 'left' && posRef.current >= singleWidth) posRef.current = 0
        if (direction === 'right' && posRef.current <= -singleWidth) posRef.current = 0
        track.style.transform = `translateX(${-posRef.current}px)`
      }
      lastTimeRef.current = timestamp
      animRef.current = requestAnimationFrame(animate)
    }

    animRef.current = requestAnimationFrame(animate)

    if (pauseOnHover) {
      const el = track.parentElement
      if (el) {
        el.addEventListener('mouseenter', () => { isPausedRef.current = true })
        el.addEventListener('mouseleave', () => { isPausedRef.current = false })
      }
    }

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [speed, direction, pauseOnHover])

  return (
    <div className={cn('overflow-hidden', className)}>
      <div
        ref={trackRef}
        className="flex items-center will-change-transform"
        style={{ width: 'max-content' }}
      >
        {children}
        {children}
      </div>
    </div>
  )
}
