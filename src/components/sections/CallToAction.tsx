import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { GradientButton } from '@/components/ui/GradientButton'
import { GradientOrb } from '@/components/backgrounds/GradientOrb'

export function CallToAction() {
  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-accent-purple/5 to-dark-900" />
      <div className="absolute inset-0 bg-grid opacity-50" />
      <GradientOrb color="blue" position="top-0 left-1/4" size="w-[600px] h-[300px]" />
      <GradientOrb color="purple" position="bottom-0 right-1/4" size="w-[400px] h-[200px]" />

      <motion.div
        className="relative w-full max-w-3xl mx-auto text-center z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-glow">
          Ready to Transform Your
          <br />
          Business with <span className="gradient-text">AI</span>?
        </h2>
        <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto">
          Let&apos;s discuss how AI can solve your biggest challenges and unlock new opportunities for growth.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <GradientButton href="https://app.lemcal.com/@fidisys/contact-us">
            Schedule a Call <ArrowRight size={18} />
          </GradientButton>
          <GradientButton href="#services" variant="outline">
            Learn More
          </GradientButton>
        </div>
      </motion.div>
    </section>
  )
}
