'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  glowOnHover?: boolean
  tiltOnHover?: boolean
  onClick?: () => void
}

export default function GlassCard({
  children,
  className,
  glowOnHover = true,
  tiltOnHover = true,
  onClick,
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || !tiltOnHover) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      x: (py - 0.5) * -10,
      y: (px - 0.5) * 10,
    })
    setGlowPos({ x: px * 100, y: py * 100 })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setIsHovered(false)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      onClick={onClick}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
      className={cn(
        'relative glass rounded-2xl overflow-hidden',
        'transition-shadow duration-500',
        glowOnHover && isHovered && 'glow-champagne',
        className
      )}
      data-cursor-hover
    >
      {glowOnHover && (
        <motion.div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          animate={{ opacity: isHovered ? 1 : 0 }}
          style={{
            background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, rgba(201,168,118,0.12) 0%, transparent 60%)`,
          }}
        />
      )}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(230,203,149,0.05) 0%, transparent 50%)',
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
