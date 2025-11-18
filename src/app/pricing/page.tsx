import Pageheader from '@/components/sections/pricing/Pageheader'
import Hero from '@/components/sections/pricing/Hero'
import Pricing from '@/components/sections/pricing/Pricing'
import Faq from '@/components/sections/pricing/Faq'
import Cta from '@/components/sections/pricing/Cta'

export default function PricingPage() {
  return (
    <>
      <Pageheader />
      <Hero />
      <Pricing />
      <Faq />
      <Cta />
    </>
  )
}