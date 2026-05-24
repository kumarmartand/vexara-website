'use client'

import { motion } from 'framer-motion'
import { VexaraWordmark, VexaraMark } from '@/components/ui/VexaraLogo'

const FOOTER_LINKS = {
  Product: ['Platform Overview', 'Capabilities', 'Integrations', 'API Reference', 'Changelog'],
  Company: ['About', 'Philosophy', 'Careers', 'Press', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Security', 'Compliance'],
}

export default function Footer() {
  return (
    <footer className="relative border-t overflow-hidden" style={{ borderColor: 'rgba(201,168,118,0.12)' }}>
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 0%, rgba(26,33,56,0.3) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <VexaraWordmark size="md" className="mb-6" />
            <p className="text-mist font-light leading-relaxed max-w-xs mb-8" style={{ fontSize: '14px' }}>
              The intelligence layer for teams that operate at the edge of what's possible.
              Quiet by design. Deliberate by default.
            </p>

            {/* Social links */}
            <div className="flex gap-4">
              {['X', 'LI', 'GH'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-mist hover:text-champagne hover:border-champagne/40 transition-all duration-300"
                  style={{ border: '1px solid rgba(139,146,168,0.3)', fontSize: '11px', letterSpacing: '0.05em' }}
                  data-cursor-hover
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h4 className="label text-ivory/80 mb-5">{group}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-mist hover:text-ivory transition-colors duration-300 font-sans"
                      style={{ fontSize: '14px' }}
                      data-cursor-hover
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between mt-16 pt-8 gap-4"
          style={{ borderTop: '1px solid rgba(201,168,118,0.1)' }}
        >
          <p className="text-mist/40 font-sans" style={{ fontSize: '12px', letterSpacing: '0.15em' }}>
            © 2026 VEXARA INC. ALL RIGHTS RESERVED.
          </p>

          <div className="flex items-center gap-2">
            <div className="h-px w-6 bg-champagne/30" />
            <span className="text-champagne/60 font-sans" style={{ fontSize: '11px', letterSpacing: '0.3em' }}>
              INTELLIGENCE, REFINED
            </span>
          </div>

          <p className="text-mist/30 font-sans" style={{ fontSize: '11px', letterSpacing: '0.1em' }}>
            SOC 2 TYPE II · ISO 27001 · GDPR READY
          </p>
        </div>
      </div>

      {/* Watermark */}
      <div
        className="absolute bottom-0 right-8 pointer-events-none select-none opacity-[0.03]"
        style={{ fontSize: '200px' }}
        aria-hidden="true"
      >
        <VexaraMark size={200} />
      </div>
    </footer>
  )
}
