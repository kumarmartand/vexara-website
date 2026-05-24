'use client'

import { motion } from 'framer-motion'

interface VexaraLogoProps {
  variant?: 'mark' | 'horizontal' | 'full'
  size?: number
  animate?: boolean
  className?: string
}

export function VexaraMark({
  size = 48,
  animate = false,
  className = '',
}: {
  size?: number
  animate?: boolean
  className?: string
}) {
  const variants = {
    hidden: { opacity: 0, pathLength: 0 },
    visible: {
      opacity: 1,
      pathLength: 1,
      transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  }

  const Mark = animate ? motion.svg : 'svg'

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 230"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Vexara mark"
    >
      <defs>
        <linearGradient id="logoGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E6CB95" />
          <stop offset="50%" stopColor="#C9A876" />
          <stop offset="100%" stopColor="#A8895B" />
        </linearGradient>
        <linearGradient id="logoGoldEdge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2DDB0" />
          <stop offset="100%" stopColor="#B8975F" />
        </linearGradient>
        <filter id="logoGlow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      <g transform="translate(0,15)">
        <path d="M 0 0 L 36 0 L 110 175 L 92 215 Z" fill="url(#logoGold)" />
        <path d="M 184 0 L 220 0 L 128 215 L 110 175 Z" fill="url(#logoGoldEdge)" />
        <path d="M 92 215 L 110 175 L 128 215 L 110 222 Z" fill="#F2DDB0" />
        <rect x="0" y="-14" width="220" height="6" fill="#C9A876" />
        <path
          d="M 50 12 L 110 152 L 170 12"
          fill="none"
          stroke="#0B1020"
          strokeWidth="3"
          opacity="0.45"
        />
      </g>
    </svg>
  )
}

export function VexaraWordmark({
  className = '',
  size = 'md',
}: {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}) {
  const sizes = {
    sm: { mark: 28, text: 'text-lg', spacing: 'tracking-wider' },
    md: { mark: 36, text: 'text-2xl', spacing: 'tracking-wider' },
    lg: { mark: 48, text: 'text-4xl', spacing: 'tracking-wider' },
  }
  const s = sizes[size]

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <VexaraMark size={s.mark} />
      <div className="w-px h-8 bg-champagne/30" />
      <span
        className={`font-display font-medium text-ivory ${s.text} ${s.spacing}`}
        style={{ letterSpacing: '0.12em' }}
      >
        VEXARA
      </span>
    </div>
  )
}

export function VexaraAnimatedMark({
  size = 80,
  className = '',
}: {
  size?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <VexaraMark size={size} />
    </motion.div>
  )
}
