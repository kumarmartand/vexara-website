'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { VexaraMark, VexaraMark as LogoMark } from '@/components/ui/VexaraLogo'
import MagneticButton from '@/components/ui/MagneticButton'

export default function FinalCTA() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '-15%'])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.8])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      id="contact"
    >
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: bgY }}
      >
        {/* Central glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(201,168,118,0.07) 0%, rgba(26,33,56,0.2) 30%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />

        {/* Orbiting rings */}
        {[400, 600, 800].map((size, i) => (
          <motion.div
            key={size}
            className="absolute top-1/2 left-1/2 rounded-full border"
            style={{
              width: size,
              height: size,
              marginLeft: -size / 2,
              marginTop: -size / 2,
              borderColor: `rgba(201,168,118,${0.06 - i * 0.015})`,
            }}
            animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
            transition={{ duration: 60 + i * 20, repeat: Infinity, ease: 'linear' }}
          />
        ))}

        {/* Floating particles */}
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-champagne"
            style={{
              left: `${15 + (i * 7) % 70}%`,
              top: `${20 + (i * 11) % 60}%`,
              opacity: 0.3 + (i % 4) * 0.1,
            }}
            animate={{
              y: [0, -20 - (i % 3) * 10, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 3 + (i % 4),
              repeat: Infinity,
              delay: i * 0.4,
              ease: 'easeInOut',
            }}
          />
        ))}
      </motion.div>

      {/* Top edge */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,118,0.3), transparent)' }} />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-center gap-4 mb-12"
        >
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-champagne" />
          <VexaraMark size={32} />
          <div className="w-12 h-px bg-gradient-to-l from-transparent to-champagne" />
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h2
            className="font-display font-medium text-ivory"
            style={{
              fontSize: 'clamp(48px, 8vw, 128px)',
              lineHeight: 0.95,
              letterSpacing: '-0.02em',
            }}
          >
            The future
            <br />
            <span className="text-gradient-champagne italic">has arrived.</span>
          </h2>
        </motion.div>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-mist font-light leading-relaxed mt-8 max-w-lg mx-auto"
          style={{ fontSize: '17px' }}
        >
          Join the teams already operating at the edge of what intelligence can do.
          No demo required. Start in minutes.
        </motion.p>

        {/* Email form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="mt-14"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="flex flex-col items-center gap-4"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, rgba(201,168,118,0.2), rgba(201,168,118,0.05))', border: '1px solid rgba(201,168,118,0.4)' }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C9A876" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="font-display italic text-champagne" style={{ fontSize: '22px' }}>
                You're on the list.
              </p>
              <p className="text-mist" style={{ fontSize: '14px' }}>
                We'll reach out shortly. Intelligence, incoming.
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <div className="flex-1 relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@company.com"
                  required
                  className="w-full px-6 py-4 rounded-full font-sans text-sm bg-transparent text-ivory placeholder-mist/50 outline-none transition-all duration-300 focus:border-champagne/50"
                  style={{
                    border: '1px solid rgba(201,168,118,0.25)',
                    background: 'rgba(26,33,56,0.5)',
                    backdropFilter: 'blur(12px)',
                  }}
                  data-cursor-hover
                />
                <div
                  className="absolute inset-0 rounded-full pointer-events-none opacity-0 focus-within:opacity-100 transition-opacity duration-300"
                  style={{ boxShadow: '0 0 0 1px rgba(201,168,118,0.4), 0 0 20px rgba(201,168,118,0.08)' }}
                />
              </div>
              <MagneticButton variant="primary" strength={0.3}>
                <span>Request Access</span>
              </MagneticButton>
            </form>
          )}
        </motion.div>

        {/* Trust note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-mist/50 mt-5"
          style={{ fontSize: '12px', letterSpacing: '0.15em' }}
        >
          No credit card. SOC 2 Type II certified. Enterprise SLAs available.
        </motion.p>

        {/* Bottom divider with tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-24 pt-12 border-t"
          style={{ borderColor: 'rgba(201,168,118,0.1)' }}
        >
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-10 bg-champagne/40" />
            <span
              className="font-sans uppercase tracking-widest text-mist/50"
              style={{ fontSize: '11px', letterSpacing: '0.35em' }}
            >
              Intelligence, Refined
            </span>
            <div className="h-px w-10 bg-champagne/40" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
