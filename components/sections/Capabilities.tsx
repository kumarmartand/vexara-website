'use client'

import { motion } from 'framer-motion'
import GlassCard from '@/components/ui/GlassCard'
import { useInView } from '@/hooks/useScrollProgress'
import { staggerContainer, fadeUp } from '@/lib/animations'

const CAPABILITIES = [
  {
    id: '01',
    title: 'Predictive Synthesis',
    tagline: 'Know before you know.',
    description:
      'Vexara cross-references thousands of contextual signals to surface emerging patterns before they become apparent — giving your team a temporal edge.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 4L28 10V22L16 28L4 22V10L16 4Z" stroke="url(#capGold1)" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="16" cy="16" r="4" fill="url(#capGold1)" opacity="0.8" />
        <defs>
          <linearGradient id="capGold1" x1="4" y1="4" x2="28" y2="28">
            <stop stopColor="#E6CB95" /><stop offset="1" stopColor="#A8895B" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: '02',
    title: 'Semantic Memory',
    tagline: 'Context that compounds.',
    description:
      'Every interaction, every document, every decision enriches the shared intelligence layer. Vexara remembers what matters and forgets what doesn\'t.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 8h20M6 16h14M6 24h18" stroke="url(#capGold2)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="26" cy="16" r="3" fill="url(#capGold2)" opacity="0.9" />
        <defs>
          <linearGradient id="capGold2" x1="6" y1="8" x2="28" y2="24">
            <stop stopColor="#E6CB95" /><stop offset="1" stopColor="#A8895B" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: '03',
    title: 'Multi-Agent Orchestration',
    tagline: 'Intelligence in formation.',
    description:
      'Purpose-built agents coordinate silently in the background — each focused on a domain, all unified by a shared objective model. No prompting required.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="8" r="3" stroke="url(#capGold3)" strokeWidth="1.5" />
        <circle cx="8" cy="22" r="3" stroke="url(#capGold3)" strokeWidth="1.5" />
        <circle cx="24" cy="22" r="3" stroke="url(#capGold3)" strokeWidth="1.5" />
        <path d="M16 11v4M16 15l-5 4M16 15l5 4" stroke="url(#capGold3)" strokeWidth="1.5" strokeLinecap="round" />
        <defs>
          <linearGradient id="capGold3" x1="8" y1="5" x2="24" y2="25">
            <stop stopColor="#E6CB95" /><stop offset="1" stopColor="#A8895B" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: '04',
    title: 'Causal Reasoning',
    tagline: 'Second-order clarity.',
    description:
      'Move beyond correlation. Vexara models causal chains so every recommendation comes with the understanding of why — and what happens if you act, or don\'t.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 16 Q10 8 16 16 Q22 24 28 16" stroke="url(#capGold4)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M22 12l6 4-6 4" stroke="url(#capGold4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="capGold4" x1="4" y1="16" x2="28" y2="16">
            <stop stopColor="#E6CB95" /><stop offset="1" stopColor="#A8895B" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: '05',
    title: 'Real-time Adaptation',
    tagline: 'Always in context.',
    description:
      'The world doesn\'t wait. Vexara continuously re-evaluates its model of your situation as new information arrives, keeping recommendations current to the millisecond.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="10" stroke="url(#capGold5)" strokeWidth="1.5" strokeDasharray="4 3" />
        <path d="M16 8v8l5 3" stroke="url(#capGold5)" strokeWidth="1.5" strokeLinecap="round" />
        <defs>
          <linearGradient id="capGold5" x1="6" y1="6" x2="26" y2="26">
            <stop stopColor="#E6CB95" /><stop offset="1" stopColor="#A8895B" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: '06',
    title: 'Sovereign Security',
    tagline: 'Your intelligence. Yours.',
    description:
      'End-to-end encryption, on-premise deployment options, and zero-retention inference mean your most sensitive thinking never leaves your control.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 4L26 8v8c0 6-4.5 10.5-10 12C10.5 26.5 6 22 6 16V8l10-4z" stroke="url(#capGold6)" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M11 16l3.5 3.5L21 12" stroke="url(#capGold6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="capGold6" x1="6" y1="4" x2="26" y2="28">
            <stop stopColor="#E6CB95" /><stop offset="1" stopColor="#A8895B" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
]

export default function Capabilities() {
  const { ref, inView } = useInView(0.1)

  return (
    <section className="relative py-32 md:py-48 overflow-hidden" id="capabilities">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 0%, rgba(26,33,56,0.5) 0%, transparent 70%)',
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,118,0.3), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-2xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <div className="label mb-6">AI Capabilities</div>
            <h2
              className="font-display font-medium text-ivory"
              style={{ fontSize: 'clamp(36px, 5vw, 72px)', lineHeight: 1.05, letterSpacing: '-0.01em' }}
            >
              Technology from
              <br />
              <span className="text-gradient-champagne italic">five years ahead.</span>
            </h2>
            <p className="text-mist font-light leading-relaxed mt-6" style={{ fontSize: '16px' }}>
              Every capability is designed to feel effortless while working at a depth most systems never reach.
            </p>
          </motion.div>
        </div>

        {/* Cards grid */}
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {CAPABILITIES.map((cap, i) => (
            <motion.div
              key={cap.id}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    delay: i * 0.1,
                    duration: 0.8,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  },
                },
              }}
            >
              <GlassCard className="h-full p-8 group" glowOnHover tiltOnHover>
                {/* ID + icon */}
                <div className="flex items-start justify-between mb-8">
                  <span className="label text-mist/50" style={{ fontSize: '10px' }}>{cap.id}</span>
                  <motion.div
                    className="opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    {cap.icon}
                  </motion.div>
                </div>

                {/* Title */}
                <h3
                  className="font-display font-medium text-ivory mb-1"
                  style={{ fontSize: '22px', letterSpacing: '0.01em' }}
                >
                  {cap.title}
                </h3>

                {/* Tagline */}
                <p className="text-champagne font-sans text-sm mb-4 italic">{cap.tagline}</p>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-champagne/30 via-champagne/10 to-transparent mb-4" />

                {/* Description */}
                <p className="text-mist font-light leading-relaxed" style={{ fontSize: '14px' }}>
                  {cap.description}
                </p>

                {/* Hover CTA */}
                <motion.div
                  className="flex items-center gap-2 mt-6 text-champagne opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                >
                  <span style={{ fontSize: '12px', letterSpacing: '0.2em' }}>EXPLORE</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </motion.div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-mist mb-6" style={{ fontSize: '15px' }}>
            Every capability works together — not as features, but as a unified intelligence.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-champagne hover:text-champagne-light transition-colors duration-300"
            style={{ fontSize: '13px', letterSpacing: '0.25em', textTransform: 'uppercase' }}
          >
            View full documentation
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
