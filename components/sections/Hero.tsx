'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import NeuralCanvas from '@/components/ui/NeuralCanvas'
import MagneticButton from '@/components/ui/MagneticButton'
import { VexaraMark } from '@/components/ui/VexaraLogo'
import { staggerContainer, fadeUp } from '@/lib/animations'

const HEADLINE_WORDS = ['The Operating System', 'for Intelligent', 'Futures.']

const ROTATING_PHRASES = [
  'Intelligence, Refined.',
  'Infrastructure Reimagined.',
  'Where AI Meets Intention.',
  'Built for What Comes Next.',
]

export default function Hero() {
  const [rotatingIdx, setRotatingIdx] = useState(0)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 30 })
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 30 })

  useEffect(() => {
    const id = setInterval(() => {
      setRotatingIdx((i) => (i + 1) % ROTATING_PHRASES.length)
    }, 3500)
    return () => clearInterval(id)
  }, [])

  const handleMouseMove = (e: React.MouseEvent) => {
    const cx = window.innerWidth / 2
    const cy = window.innerHeight / 2
    mouseX.set((e.clientX - cx) * 0.02)
    mouseY.set((e.clientY - cy) * 0.02)
  }

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
      aria-label="Hero"
    >
      {/* Neural canvas background */}
      <div className="absolute inset-0 z-0">
        <NeuralCanvas />
      </div>

      {/* Ambient radial gradient */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(26,33,56,0.5) 0%, #0B1020 80%)',
        }}
      />

      {/* Orbiting ambient glows */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full pointer-events-none z-0"
        style={{
          x: smoothX,
          y: smoothY,
          background: 'radial-gradient(circle, rgba(201,168,118,0.06) 0%, transparent 70%)',
          left: '50%',
          top: '50%',
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
      <div
        className="absolute top-1/4 -left-40 w-[500px] h-[500px] rounded-full pointer-events-none z-0 orb-champagne orb"
        style={{ filter: 'blur(120px)', opacity: 0.25 }}
      />
      <div
        className="absolute bottom-1/4 -right-40 w-[400px] h-[400px] rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(26,33,56,0.9) 0%, transparent 70%)',
          filter: 'blur(100px)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 md:px-12 max-w-7xl mx-auto w-full">

        {/* Logo reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.34, 1.56, 0.64, 1] }}
          className="mb-10 md:mb-14"
        >
          <div className="relative">
            <VexaraMark size={72} className="relative z-10" />
            <motion.div
              className="absolute inset-0 rounded-full"
              animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.4, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                background: 'radial-gradient(circle, rgba(201,168,118,0.2) 0%, transparent 70%)',
                filter: 'blur(20px)',
              }}
            />
          </div>
        </motion.div>

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-8"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-champagne" />
            <span className="label">Intelligence, Refined</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-champagne" />
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="overflow-hidden"
        >
          {HEADLINE_WORDS.map((word, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 80, rotateX: -20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  transition: {
                    delay: 0.6 + i * 0.15,
                    duration: 1,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  },
                },
              }}
              style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
            >
              <h1
                className="font-display font-medium text-ivory block"
                style={{
                  fontSize: 'clamp(48px, 7vw, 112px)',
                  lineHeight: 1.05,
                  letterSpacing: '-0.01em',
                  textShadow: i === 2 ? '0 0 60px rgba(201,168,118,0.15)' : undefined,
                }}
              >
                {i === 2 ? (
                  <span className="text-gradient-champagne italic">{word}</span>
                ) : (
                  word
                )}
              </h1>
            </motion.div>
          ))}
        </motion.div>

        {/* Rotating sub-phrase */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mt-6 h-8 overflow-hidden"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={rotatingIdx}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-mist font-sans text-sm md:text-base tracking-widest uppercase"
            >
              {ROTATING_PHRASES[rotatingIdx]}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-10 text-mist font-sans font-light leading-relaxed max-w-xl"
          style={{ fontSize: 'clamp(15px, 1.5vw, 18px)' }}
        >
          Vexara is the intelligence layer that thinks alongside the teams that move
          with intention — drafting, deciding, refining. Quiet by design.
          Deliberate by default.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-12 flex flex-col sm:flex-row gap-4 items-center"
        >
          <MagneticButton variant="primary" href="#capabilities">
            <span>Experience Vexara</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </MagneticButton>
          <MagneticButton variant="secondary" href="#showcase">
            <span>See how it works</span>
          </MagneticButton>
        </motion.div>

        {/* Stats inline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.8 }}
          className="mt-16 flex items-center gap-8 md:gap-16 flex-wrap justify-center"
        >
          {[
            { value: '99.9%', label: 'Uptime SLA' },
            { value: '<50ms', label: 'Avg. Latency' },
            { value: '10M+', label: 'Decisions / Day' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div
                className="font-display font-medium text-champagne"
                style={{ fontSize: 'clamp(22px, 2.5vw, 32px)', letterSpacing: '-0.02em' }}
              >
                {value}
              </div>
              <div className="label mt-1 text-mist" style={{ fontSize: '10px', letterSpacing: '0.3em' }}>
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="label" style={{ fontSize: '10px', letterSpacing: '0.35em', color: '#8B92A8' }}>
          SCROLL
        </span>
        <div className="w-px h-12 overflow-hidden">
          <motion.div
            className="w-full h-full bg-gradient-to-b from-champagne to-transparent"
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>

      {/* Bottom edge fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-10"
        style={{
          background: 'linear-gradient(to top, #0B1020, transparent)',
        }}
      />
    </section>
  )
}
