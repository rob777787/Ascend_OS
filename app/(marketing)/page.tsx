import { Hero } from '@/components/marketing/hero'
import { Pricing } from '@/components/marketing/pricing'
import { Services } from '@/components/marketing/services'
import { Testimonials } from '@/components/marketing/testimonials'

export default function LandingPage() {
  return (
    <>
      <Hero />
      <Services />
      <Pricing />
      <Testimonials />
    </>
  )
}
