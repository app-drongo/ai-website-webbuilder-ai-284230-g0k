import Pageheader from '@/components/sections/about/Pageheader'
import Hero from '@/components/sections/about/Hero'
import About from '@/components/sections/about/About'
import Team from '@/components/sections/about/Team'
import Cta from '@/components/sections/about/Cta'

export default function AboutPage() {
  return (
    <>
      <Pageheader />
      <Hero />
      <About />
      <Team />
      <Cta />
    </>
  )
}