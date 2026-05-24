'use client'

import { motion } from 'framer-motion'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import Marquee from '@/components/ui/Marquee'
import GlassCard from '@/components/ui/GlassCard'
import { staggerContainer } from '@/lib/animations'

const STATS = [
  { value: 2400, suffix: '+', label: 'Enterprise Teams', description: 'across 40+ countries' },
  { value: 99, suffix: '.9%', label: 'Uptime SLA', description: 'with zero-downtime deploys' },
  { value: 10, suffix: 'M+', label: 'Daily Decisions', description: 'processed with certainty' },
  { value: 47, suffix: 'ms', label: 'P99 Latency', description: 'end-to-end inference' },
]

const LOGOS = [
  'Meridian Capital', 'Aether Labs', 'Polaris Systems', 'Nexova', 'Stratum AI',
  'Quorum Health', 'Spectra Group', 'Helix Ventures', 'Cognex Corp', 'Omnis',
]

const TESTIMONIALS = [
  {
    quote: 'Vexara doesn\'t feel like AI. It feels like the senior advisor I never had — present, accurate, and never overwhelming.',
    author: 'Dr. Lena Hartmann',
    title: 'Chief Strategy Officer',
    company: 'Meridian Capital',
    initials: 'LH',
  },
  {
    quote: 'We replaced four separate tools with Vexara. The synthesis quality is unlike anything we\'ve evaluated. It thinks across silos.',
    author: 'Marcus Webb',
    title: 'Head of AI Infrastructure',
    company: 'Polaris Systems',
    initials: 'MW',
  },
  {
    quote: 'The causal reasoning layer changed how we make investment decisions. We\'re not faster — we\'re more right.',
    author: 'Yuki Tanaka',
    title: 'Managing Partner',
    company: 'Helix Ventures',
    initials: 'YT',
  },
]

function LogoItem({ name }: { name: string }) {
  return (
    <div className="flex items-center mx-10 opacity-40 hover:opacity-70 transition-opacity duration-500 cursor-default select-none">
      <div className="h-px w-4 bg-champagne/50 mr-3" />
      <span
        className="font-display italic text-ivory whitespace-nowrap"
        style={{ fontSize: '16px', letterSpacing: '0.05em' }}
      >
        {name}
      </span>
    </div>
  )
}

export default function SocialProof() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden" id="proof">
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,118,0.2), transparent)' }} />

      {/* Subtle background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 100%, rgba(26,33,56,0.4) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
        >
          <div className="label mb-6">Trusted by the Deliberate</div>
          <h2
            className="font-display font-medium text-ivory max-w-2xl"
            style={{ fontSize: 'clamp(36px, 5vw, 72px)', lineHeight: 1.05, letterSpacing: '-0.01em' }}
          >
            Results that
            <br />
            <span className="text-gradient-champagne italic">speak precisely.</span>
          </h2>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24"
        >
          {STATS.map(({ value, suffix, label, description }, i) => (
            <motion.div
              key={label}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { delay: i * 0.1, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
                },
              }}
              className="glass rounded-2xl p-6 border-gradient-champagne"
            >
              <div
                className="font-display font-medium text-champagne"
                style={{ fontSize: 'clamp(36px, 4vw, 56px)', lineHeight: 1, letterSpacing: '-0.02em' }}
              >
                <AnimatedCounter value={value} suffix={suffix} duration={2200} />
              </div>
              <div className="label mt-2 text-ivory" style={{ fontSize: '11px', letterSpacing: '0.25em' }}>
                {label}
              </div>
              <p className="text-mist mt-1" style={{ fontSize: '12px' }}>{description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Logo marquee */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="label text-center mb-8 text-mist/60">
            Trusted by teams at
          </div>
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-24 pointer-events-none z-10" style={{ background: 'linear-gradient(90deg, #0B1020, transparent)' }} />
            <div className="absolute right-0 top-0 bottom-0 w-24 pointer-events-none z-10" style={{ background: 'linear-gradient(-90deg, #0B1020, transparent)' }} />
            <Marquee speed={35} className="py-4">
              {LOGOS.map((name) => (
                <LogoItem key={name} name={name} />
              ))}
            </Marquee>
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.author}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { delay: i * 0.15, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
                },
              }}
            >
              <GlassCard className="p-8 h-full flex flex-col" glowOnHover tiltOnHover>
                {/* Quote mark */}
                <div
                  className="font-display text-champagne/20 mb-4 leading-none select-none"
                  style={{ fontSize: '72px', lineHeight: 0.8 }}
                  aria-hidden="true"
                >
                  "
                </div>

                {/* Quote */}
                <p
                  className="font-display italic text-ivory leading-relaxed flex-1"
                  style={{ fontSize: '18px', fontWeight: 400 }}
                >
                  {t.quote}
                </p>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-champagne/30 to-transparent my-6" />

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, #E6CB95, #A8895B)',
                    }}
                  >
                    <span className="text-obsidian font-sans font-medium text-xs">{t.initials}</span>
                  </div>
                  <div>
                    <div className="text-ivory font-medium text-sm">{t.author}</div>
                    <div className="text-mist text-xs mt-0.5">{t.title} · {t.company}</div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
