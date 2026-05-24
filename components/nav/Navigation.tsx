'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { VexaraWordmark } from '@/components/ui/VexaraLogo'
import MagneticButton from '@/components/ui/MagneticButton'

const NAV_LINKS = [
  { href: '#showcase', label: 'Platform' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#experience', label: 'Philosophy' },
  { href: '#proof', label: 'Customers' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()
  let lastY = 0

  useMotionValueEvent(scrollY, 'change', (y) => {
    const direction = y > lastY ? 'down' : 'up'
    setHidden(direction === 'down' && y > 200)
    setScrolled(y > 40)
    lastY = y
  })

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ y: 0 }}
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div
          className="transition-all duration-500"
          style={{
            background: scrolled
              ? 'rgba(11,16,32,0.85)'
              : 'transparent',
            backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
            borderBottom: scrolled
              ? '1px solid rgba(201,168,118,0.1)'
              : '1px solid transparent',
          }}
        >
          <nav className="max-w-7xl mx-auto px-6 md:px-12 h-16 md:h-20 flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex-shrink-0" data-cursor-hover>
              <VexaraWordmark size="sm" />
            </a>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="relative text-mist hover:text-ivory transition-colors duration-300 font-sans text-sm group"
                  style={{ letterSpacing: '0.05em' }}
                  data-cursor-hover
                >
                  {label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-champagne group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="#contact"
                className="text-mist hover:text-champagne transition-colors duration-300 font-sans text-sm"
                style={{ letterSpacing: '0.05em' }}
                data-cursor-hover
              >
                Sign in
              </a>
              <MagneticButton variant="primary" href="#contact" strength={0.2}>
                <span style={{ fontSize: '12px' }}>Get Access</span>
              </MagneticButton>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2 relative z-10"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              data-cursor-hover
            >
              <motion.span
                className="block w-5 h-px bg-ivory"
                animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 5 : 0 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="block w-5 h-px bg-ivory"
                animate={{ opacity: menuOpen ? 0 : 1, scaleX: menuOpen ? 0 : 1 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="block w-5 h-px bg-ivory"
                animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -5 : 0 }}
                transition={{ duration: 0.3 }}
              />
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-40 flex flex-col justify-center px-8"
            style={{ background: 'rgba(11,16,32,0.97)', backdropFilter: 'blur(20px)' }}
          >
            <div className="flex flex-col gap-8">
              {NAV_LINKS.map(({ href, label }, i) => (
                <motion.a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display font-medium text-ivory hover:text-champagne transition-colors duration-300"
                  style={{ fontSize: '36px', letterSpacing: '0.02em' }}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  {label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="mt-4"
              >
                <MagneticButton variant="primary" href="#contact" onClick={() => setMenuOpen(false)}>
                  Get Access
                </MagneticButton>
              </motion.div>
            </div>

            <div className="absolute bottom-10 left-8">
              <p className="text-mist/40 font-sans text-xs tracking-widest">
                INTELLIGENCE, REFINED
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
