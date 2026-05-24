# Vexara — Intelligence, Refined

A world-class, award-worthy website for Vexara — a futuristic AI company. Built with cinematic precision and production-ready architecture.

---

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS with brand tokens |
| Animation | Framer Motion + GSAP |
| Scroll | Lenis smooth scrolling |
| 3D / Canvas | Canvas 2D neural network (zero Three.js bundle) |
| UI | Custom glass morphism system |

---

## Brand System

- **Obsidian** `#0B1020` — primary background
- **Slate** `#1A2138` — card surfaces
- **Champagne** `#C9A876` — brand gold accent
- **Ivory** `#F5F1E8` — primary text
- **Mist** `#8B92A8` — secondary text
- **Display** Cormorant Garamond
- **Body** Inter

---

## Quick Start

```bash
# Install
npm install

# Dev server
npm run dev

# Production build
npm run build && npm start
```

---

## Deploy to Vercel (30 seconds)

### Option A — Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

### Option B — GitHub Integration
1. Push to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import repository
4. Click **Deploy**

---

## Project Structure

```
vexara-website/
├── app/
│   ├── layout.tsx          # Root layout + metadata + fonts
│   ├── page.tsx            # Main page composition
│   └── globals.css         # Design tokens + utilities
├── components/
│   ├── nav/
│   │   └── Navigation.tsx  # Animated navbar + mobile menu
│   ├── sections/
│   │   ├── Hero.tsx        # Neural canvas + cinematic intro
│   │   ├── Showcase.tsx    # Sticky scroll storytelling
│   │   ├── Capabilities.tsx # Glass cards + tilt effects
│   │   ├── Experience.tsx  # Cinematic emotional sections
│   │   ├── SocialProof.tsx # Counters + testimonials + marquee
│   │   └── FinalCTA.tsx    # Legendary closing + email capture
│   ├── ui/
│   │   ├── CustomCursor.tsx    # Magnetic glow cursor
│   │   ├── VexaraLogo.tsx      # SVG logo components
│   │   ├── MagneticButton.tsx  # Physics-based hover buttons
│   │   ├── NeuralCanvas.tsx    # Canvas neural network animation
│   │   ├── GlassCard.tsx       # Tilt + glow glass cards
│   │   ├── AnimatedCounter.tsx # Scroll-triggered counters
│   │   └── Marquee.tsx         # Smooth infinite scroll
│   ├── Footer.tsx
│   └── SmoothScrollProvider.tsx  # Lenis integration
├── hooks/
│   ├── useMousePosition.ts
│   ├── useMagnet.ts
│   └── useScrollProgress.ts
├── lib/
│   ├── animations.ts       # Framer Motion variants
│   └── utils.ts            # cn(), lerp(), clamp()
├── public/brand/           # SVG brand assets
├── tailwind.config.ts      # Brand color tokens
└── vercel.json
```

---

## What Makes This Special

### Visual System
- **Neural canvas** — real-time mouse-reactive particle network, zero external dependencies
- **Glassmorphism** — backdrop-filter with champagne glow, multi-layer depth
- **Noise texture** — subtle grain overlay for tactile premium feel
- **Champagne gradient system** — consistent gold linear/radial gradients everywhere

### Animations
- **Lenis** — butter-smooth 1.4s easing on all scroll
- **Framer Motion** — stagger reveals, spring physics, viewport triggers
- **Magnetic buttons** — spring-physics cursor attraction
- **3D card tilt** — perspective transform following mouse within card
- **Sticky scroll storytelling** — GSAP-style pinned panels via Framer scroll transforms
- **Rotating phrases** — AnimatePresence text cycling in hero
- **Animated counters** — ease-out cubic counting on scroll enter

### Architecture Decisions
- `'use client'` only where needed — server components for static sections
- `dynamic()` import for cursor (SSR-safe)
- Framer Motion scroll hooks replace GSAP for pure React approach
- Canvas 2D instead of Three.js — 60fps at zero bundle cost
- Custom cursor with lerp lag for premium feel
- Mobile menu with spring animation + body scroll lock

---

## Awwwards Checklist

- [x] Unique hero concept (neural network, not a video)
- [x] Scroll-driven storytelling (sticky panels)
- [x] Micro-interactions (magnetic buttons, card tilt, cursor)
- [x] Brand consistency (all Cormorant Garamond + champagne gold)
- [x] Mobile optimized
- [x] Lighthouse performance (static canvas, lazy imports)
- [x] Accessibility (aria-labels, focus-visible, semantic HTML)
- [x] No stock photography
- [x] Typography-first design

---

*VEXARA · BRAND SYSTEM v1 · 2026*
