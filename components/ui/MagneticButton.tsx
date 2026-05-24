'use client'

import { useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface MagneticButtonProps {
  children: React.ReactNode
  className?: string
  strength?: number
  variant?: 'primary' | 'secondary' | 'ghost'
  href?: string
  onClick?: () => void
  disabled?: boolean
}

export default function MagneticButton({
  children,
  className,
  strength = 0.35,
  variant = 'primary',
  href,
  onClick,
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      setPosition({
        x: (e.clientX - cx) * strength,
        y: (e.clientY - cy) * strength,
      })
    },
    [strength]
  )

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 })
    setIsHovered(false)
  }, [])

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true)
  }, [])

  const baseStyles = cn(
    'relative inline-flex items-center justify-center px-8 py-4 rounded-full font-sans text-sm font-medium tracking-widest uppercase',
    'transition-all duration-300 overflow-hidden select-none',
    disabled && 'opacity-50 pointer-events-none',
    className
  )

  const variantStyles = {
    primary: cn(
      'bg-champagne text-obsidian',
      'before:absolute before:inset-0 before:bg-champagne-light before:translate-y-full before:transition-transform before:duration-500 before:ease-out',
      'hover:before:translate-y-0',
      'shadow-[0_0_40px_rgba(201,168,118,0.3)]',
      'hover:shadow-[0_0_60px_rgba(201,168,118,0.5)]',
    ),
    secondary: cn(
      'bg-transparent text-ivory border border-hairline',
      'before:absolute before:inset-0 before:bg-slate/50 before:translate-y-full before:transition-transform before:duration-500 before:ease-out',
      'hover:before:translate-y-0',
      'hover:border-champagne/40',
    ),
    ghost: cn(
      'bg-transparent text-champagne',
      'hover:text-champagne-light',
      'underline-offset-4 hover:underline',
    ),
  }

  const content = (
    <motion.div
      ref={ref}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onClick={onClick}
      className={cn(baseStyles, variantStyles[variant])}
      data-cursor-hover
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant !== 'ghost' && (
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            background:
              variant === 'primary'
                ? 'radial-gradient(circle at center, rgba(242,221,176,0.2) 0%, transparent 70%)'
                : 'radial-gradient(circle at center, rgba(201,168,118,0.08) 0%, transparent 70%)',
          }}
        />
      )}
    </motion.div>
  )

  if (href) {
    return (
      <a href={href} className="inline-block" tabIndex={0}>
        {content}
      </a>
    )
  }

  return content
}
