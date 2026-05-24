'use client'

import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { VexaraMark } from '@/components/ui/VexaraLogo'

const PANELS = [
  {
    label: '01 / Perceive',
    headline: 'The quiet machinery of',
    headlineItalic: 'good decisions.',
    body: 'Vexara ingests context from every surface your team touches — documents, decisions, data streams — and builds a living model of what matters most right now.',
    accent: 'Context Awareness Engine',
    visual: 'perception',
  },
  {
    label: '02 / Reason',
    headline: 'Intelligence that',
    headlineItalic: 'thinks ahead.',
    body: 'Multi-model reasoning chains simulate second and third-order consequences before they reach the surface. Every recommendation is a product of deep deliberation.',
    accent: 'Causal Reasoning Core',
    visual: 'reasoning',
  },
  {
    label: '03 / Act',
    headline: 'Precision at the',
    headlineItalic: 'speed of thought.',
    body: 'From insight to execution in milliseconds. Vexara surfaces exactly the right action at exactly the right moment, with the confidence of certainty.',
    accent: 'Adaptive Action Layer',
    visual: 'action',
  },
]

function MockUI({ type }: { type: string }) {
  if (type === 'perception') {
    return (
      <div className="relative w-full h-full flex flex-col gap-3 p-6">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full bg-champagne animate-pulse" />
          <span className="label text-champagne" style={{ fontSize: '10px' }}>LIVE CONTEXT STREAM</span>
        </div>
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
          >
            <div
              className="h-2 rounded-full"
              style={{
                width: `${60 + Math.sin(i * 1.3) * 30}%`,
                background: i % 3 === 0
                  ? 'linear-gradient(90deg, rgba(201,168,118,0.6), rgba(201,168,118,0.1))'
                  : 'rgba(139,146,168,0.2)',
              }}
            />
            {i % 3 === 0 && (
              <span className="text-champagne text-xs font-mono opacity-70">
                {['HIGH', 'MED', 'KEY'][Math.floor(i / 2)]}
              </span>
            )}
          </motion.div>
        ))}
        <div className="absolute bottom-6 right-6 text-right">
          <div className="text-champagne font-display italic" style={{ fontSize: '13px' }}>
            4,291 signals
          </div>
          <div className="text-mist" style={{ fontSize: '10px', letterSpacing: '0.2em' }}>INDEXED NOW</div>
        </div>
      </div>
    )
  }

  if (type === 'reasoning') {
    return (
      <div className="relative w-full h-full p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-champagne" style={{ boxShadow: '0 0 8px rgba(201,168,118,0.8)' }} />
          <span className="label text-champagne" style={{ fontSize: '10px' }}>REASONING TRACE</span>
        </div>
        <div className="space-y-4">
          {[
            { node: 'Hypothesis A', confidence: 0.91, depth: 0 },
            { node: '→ Sub-premise α', confidence: 0.87, depth: 1 },
            { node: '→ Sub-premise β', confidence: 0.73, depth: 1 },
            { node: 'Hypothesis B', confidence: 0.68, depth: 0 },
            { node: '→ Conflict node', confidence: 0.31, depth: 1 },
          ].map(({ node, confidence, depth }, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-3"
              style={{ paddingLeft: depth * 20 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.2 }}
            >
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span style={{ fontSize: '11px', color: depth ? '#8B92A8' : '#F5F1E8' }}>{node}</span>
                  <span style={{ fontSize: '10px', color: confidence > 0.7 ? '#C9A876' : '#8B92A8' }}>
                    {Math.round(confidence * 100)}%
                  </span>
                </div>
                <div className="h-0.5 bg-slate rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: confidence > 0.7
                        ? 'linear-gradient(90deg, #E6CB95, #C9A876)'
                        : 'rgba(139,146,168,0.4)',
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${confidence * 100}%` }}
                    transition={{ delay: i * 0.2 + 0.3, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full h-full p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-full bg-champagne" />
        <span className="label text-champagne" style={{ fontSize: '10px' }}>ACTION QUEUE</span>
      </div>
      <div className="space-y-3">
        {[
          { action: 'Draft proposal updated', latency: '12ms', status: 'done' },
          { action: 'Stakeholder briefing queued', latency: '8ms', status: 'done' },
          { action: 'Risk analysis complete', latency: '47ms', status: 'done' },
          { action: 'Alignment check running', latency: '—', status: 'active' },
        ].map(({ action, latency, status }, i) => (
          <motion.div
            key={i}
            className="flex items-center justify-between py-2 border-b"
            style={{ borderColor: 'rgba(201,168,118,0.1)' }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.12 }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: status === 'done' ? '#C9A876' : '#F2DDB0',
                  boxShadow: status === 'active' ? '0 0 6px rgba(242,221,176,0.8)' : 'none',
                  animation: status === 'active' ? 'pulse 1.5s infinite' : 'none',
                }}
              />
              <span style={{ fontSize: '12px', color: status === 'active' ? '#F5F1E8' : '#8B92A8' }}>
                {action}
              </span>
            </div>
            <span style={{ fontSize: '10px', color: '#C9A876', fontFamily: 'monospace' }}>{latency}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default function Showcase() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const panel1Progress = useTransform(scrollYProgress, [0, 0.33], [0, 1])
  const panel2Progress = useTransform(scrollYProgress, [0.33, 0.66], [0, 1])
  const panel3Progress = useTransform(scrollYProgress, [0.66, 1], [0, 1])

  const bgOpacity1 = useTransform(scrollYProgress, [0, 0.2, 0.33], [1, 1, 0])
  const bgOpacity2 = useTransform(scrollYProgress, [0.2, 0.33, 0.55, 0.66], [0, 1, 1, 0])
  const bgOpacity3 = useTransform(scrollYProgress, [0.55, 0.66, 1], [0, 1, 1])

  return (
    <div ref={containerRef} className="relative" style={{ height: '300vh' }} id="showcase">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        {/* Background orbs that shift per panel */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ opacity: bgOpacity1 }}
        >
          <div
            className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(201,168,118,0.08) 0%, transparent 70%)',
              filter: 'blur(60px)',
            }}
          />
        </motion.div>
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ opacity: bgOpacity2 }}
        >
          <div
            className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(201,168,118,0.07) 0%, transparent 70%)',
              filter: 'blur(80px)',
            }}
          />
        </motion.div>

        <div className="max-w-7xl mx-auto w-full px-6 md:px-12">
          {/* Section label */}
          <div className="flex items-center gap-4 mb-12">
            <div className="label">How Vexara Works</div>
            <div className="flex-1 h-px bg-hairline" />
            <VexaraMark size={24} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: rotating text panels */}
            <div className="relative h-64 md:h-80">
              {PANELS.map((panel, i) => {
                const progress = [panel1Progress, panel2Progress, panel3Progress][i]
                return (
                  <motion.div
                    key={i}
                    className="absolute inset-0"
                    style={{
                      opacity: useTransform(
                        scrollYProgress,
                        i === 0
                          ? [0, 0.1, 0.3, 0.4]
                          : i === 1
                          ? [0.3, 0.4, 0.6, 0.7]
                          : [0.6, 0.7, 1, 1],
                        i === 0
                          ? [0, 1, 1, 0]
                          : i === 1
                          ? [0, 1, 1, 0]
                          : [0, 1, 1, 1]
                      ),
                      y: useTransform(
                        scrollYProgress,
                        i === 0
                          ? [0, 0.1, 0.3, 0.4]
                          : i === 1
                          ? [0.3, 0.4, 0.6, 0.7]
                          : [0.6, 0.7, 1, 1],
                        i === 0
                          ? [30, 0, 0, -30]
                          : i === 1
                          ? [30, 0, 0, -30]
                          : [30, 0, 0, 0]
                      ),
                    }}
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <span className="label">{panel.label}</span>
                    </div>
                    <h2
                      className="font-display font-medium text-ivory"
                      style={{
                        fontSize: 'clamp(36px, 4.5vw, 72px)',
                        lineHeight: 1.1,
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {panel.headline}
                      <br />
                      <span className="text-gradient-champagne italic">{panel.headlineItalic}</span>
                    </h2>
                    <p className="text-mist font-light leading-relaxed mt-6 max-w-md" style={{ fontSize: '15px' }}>
                      {panel.body}
                    </p>
                    <div className="mt-8 inline-flex items-center gap-3">
                      <div className="h-px w-8 bg-champagne/50" />
                      <span className="label text-champagne" style={{ fontSize: '10px' }}>{panel.accent}</span>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Right: animated UI mockup */}
            <div className="relative">
              <div
                className="glass rounded-2xl overflow-hidden border-gradient-champagne"
                style={{
                  minHeight: '380px',
                  boxShadow: '0 32px 80px rgba(0,0,0,0.5), 0 0 60px rgba(201,168,118,0.06)',
                }}
              >
                {/* Terminal chrome */}
                <div
                  className="flex items-center gap-2 px-5 py-3 border-b"
                  style={{ borderColor: 'rgba(201,168,118,0.12)', background: 'rgba(11,16,32,0.6)' }}
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                  <div className="flex-1" />
                  <VexaraMark size={16} />
                  <span className="label text-mist/60 ml-2" style={{ fontSize: '9px' }}>VEXARA CORE</span>
                </div>

                <div className="relative" style={{ minHeight: '320px' }}>
                  {PANELS.map((panel, i) => (
                    <motion.div
                      key={i}
                      className="absolute inset-0"
                      style={{
                        opacity: useTransform(
                          scrollYProgress,
                          i === 0
                            ? [0, 0.1, 0.3, 0.4]
                            : i === 1
                            ? [0.3, 0.4, 0.6, 0.7]
                            : [0.6, 0.7, 1, 1],
                          i === 0
                            ? [0, 1, 1, 0]
                            : i === 1
                            ? [0, 1, 1, 0]
                            : [0, 1, 1, 1]
                        ),
                      }}
                    >
                      <MockUI type={panel.visual} />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Floating decorative element */}
              <motion.div
                className="absolute -top-4 -right-4 glass rounded-xl p-3"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}
              >
                <div className="text-champagne font-display italic" style={{ fontSize: '24px' }}>∞</div>
              </motion.div>
            </div>
          </div>

          {/* Progress indicators */}
          <div className="flex items-center gap-2 mt-12">
            {PANELS.map((_, i) => (
              <motion.div
                key={i}
                className="h-px rounded-full transition-all duration-500"
                style={{
                  width: '40px',
                  background: 'rgba(201,168,118,0.3)',
                  scaleX: useTransform(
                    scrollYProgress,
                    i === 0 ? [0, 0.33] : i === 1 ? [0.33, 0.66] : [0.66, 1],
                    [0.3, 1]
                  ),
                  opacity: useTransform(
                    scrollYProgress,
                    i === 0 ? [0, 0.05, 0.33, 0.4] : i === 1 ? [0.3, 0.38, 0.66, 0.72] : [0.63, 0.7, 1, 1],
                    i === 2 ? [0.3, 1, 1, 1] : [0.3, 1, 1, 0.3]
                  ),
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
