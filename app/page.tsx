'use client'

import dynamic from 'next/dynamic'
import SmoothScrollProvider from '@/components/SmoothScrollProvider'
import Navigation from '@/components/nav/Navigation'
import Hero from '@/components/sections/Hero'
import Showcase from '@/components/sections/Showcase'
import Capabilities from '@/components/sections/Capabilities'
import Experience from '@/components/sections/Experience'
import SocialProof from '@/components/sections/SocialProof'
import FinalCTA from '@/components/sections/FinalCTA'
import Footer from '@/components/Footer'

const CustomCursor = dynamic(() => import('@/components/ui/CustomCursor'), {
  ssr: false,
})

export default function Home() {
  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <Navigation />
      <main className="relative bg-obsidian">
        <Hero />
        <Showcase />
        <Capabilities />
        <Experience />
        <SocialProof />
        <FinalCTA />
      </main>
      <Footer />
    </SmoothScrollProvider>
  )
}
