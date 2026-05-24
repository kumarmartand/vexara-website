'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { VexaraMark } from '@/components/ui/VexaraLogo'

const STATEMENTS = [
  {
    eyebrow: 'Philosophy',
    headline: 'Built for the ones\nwho see further.',
    sub: 'We built Vexara for a specific kind of mind. The one that asks not just what to do, but what should be true. The leader who doesn\'t want intelligence as a tool — they want it as a partner.',
  },
  {
    eyebrow: 'Design Principle',
    headline: 'Quiet by design.\nDeliberate by default.',
    sub: 'No alerts demanding attention. No dashboards screaming for clicks. Vexara surfaces what matters and stays silent when it doesn\'t. Because good intelligence isn\'t loud.',
  },
  {
    eyebrow: 'The Standard',
    headline: 'The future has\narrived differently.',
    sub: 'Not with fanfare. Not with flash. It arrived in a product that simply works — that understands you before you finish speaking, that acts before you realize you needed it to.',
  },
]

function CinematicStatement({
  statement,
  index,
}: {
  statement: (typeof STATEMENTS)[0]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [60, 0, 0, -60])
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95])

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y, scale }}
      className="min-h-screen flex items-center relative"
    >
      {/* Background glow for this panel */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: index % 2 === 0
            ? 'radial-gradient(ellipse 40% 50% at 30% 50%, rgba(201,168,118,0.05) 0%, transparent 70%)'
            : 'radial-gradient(ellipse 40% 50% at 70% 50%, rgba(201,168,118,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
          {/* Text content */}
          <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
            <div className="label mb-8">{statement.eyebrow}</div>
            <h2
              className="font-display font-medium text-ivory"
              style={{
                fontSize: 'clamp(36px, 4.5vw, 72px)',
                lineHeight: 1.05,
                letterSpacing: '-0.01em',
                whiteSpace: 'pre-line',
              }}
            >
              {statement.headline.split('\n').map((line, i) => (
                <span key={i}>
                  {i === 0 ? line : (
                    <span className="text-gradient-champagne italic">{line}</span>
                  )}
                  {i === 0 && <br />}
                </span>
              ))}
            </h2>
            <div className="h-px w-16 bg-champagne/40 my-8" />
            <p className="text-mist font-light leading-relaxed max-w-md" style={{ fontSize: '16px' }}>
              {statement.sub}
            </p>
          </div>

          {/* Visual accent */}
          <div className={`flex items-center justify-center ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
            <div className="relative">
              {/* Large decorative number */}
              <div
                className="font-display font-medium select-none"
                style={{
                  fontSize: 'clamp(160px, 20vw, 280px)',
                  lineHeight: 1,
                  letterSpacing: '-0.05em',
                  color: 'transparent',
                  WebkitTextStroke: '1px rgba(201,168,118,0.12)',
                  userSelect: 'none',
                }}
                aria-hidden="true"
              >
                0{index + 1}
              </div>

              {/* Floating mark */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}
              >
                <VexaraMark size={60} />
              </motion.div>

              {/* Ambient ring */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{ duration: 30 + index * 10, repeat: Infinity, ease: 'linear' }}
              >
                <div
                  className="w-40 h-40 rounded-full"
                  style={{
                    border: '1px solid rgba(201,168,118,0.1)',
                    background: 'transparent',
                  }}
                />
              </motion.div>
              <motion.div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                animate={{ rotate: -360 }}
                transition={{ duration: 50 + index * 5, repeat: Infinity, ease: 'linear' }}
              >
                <div
                  className="w-64 h-64 rounded-full"
                  style={{
                    border: '1px dashed rgba(201,168,118,0.06)',
                    background: 'transparent',
                  }}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section className="relative bg-obsidian overflow-hidden" id="experience">
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,118,0.2), transparent)' }} />

      {/* Floating grain texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")`,
          backgroundSize: '256px',
        }}
      />

      {STATEMENTS.map((s, i) => (
        <CinematicStatement key={i} statement={s} index={i} />
      ))}
    </section>
  )
}
