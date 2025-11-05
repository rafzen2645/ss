import { Metadata } from 'next'
import { HeroSection } from '@/components/sections/HeroSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { ExcellenceSection } from '@/components/sections/ExcellenceSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { SisterConcernsSection } from '@/components/sections/SisterConcernsSection'
import { ContactSection } from '@/components/sections/ContactSection'

export const metadata: Metadata = {
  title: 'Home',
  description: 'Leading provider of premium steel and iron products in Bangladesh. Offering precision cutting, sheet forging, pipe cores, and coil forming services.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExcellenceSection />
      <ServicesSection />
      <SisterConcernsSection />
      <ContactSection />
    </>
  )
}
