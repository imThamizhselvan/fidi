import { Hero } from '@/components/sections/Hero'
import { Services } from '@/components/sections/Services'
import { About } from '@/components/sections/About'
import { Process } from '@/components/sections/Process'
import { Works } from '@/components/sections/Works'
import { Technologies } from '@/components/sections/Technologies'
import { Clients } from '@/components/sections/Clients'
import { Testimonials } from '@/components/sections/Testimonials'
import { CallToAction } from '@/components/sections/CallToAction'

export function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Process />
      <Works />
      <Technologies />
      <Clients />
      <Testimonials />
      <CallToAction />
    </>
  )
}
