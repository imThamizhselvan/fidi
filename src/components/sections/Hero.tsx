import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { GradientButton } from '@/components/ui/GradientButton'
import { GridBackground } from '@/components/backgrounds/GridBackground'
import { GradientOrb } from '@/components/backgrounds/GradientOrb'
import { ParticleField } from '@/components/backgrounds/ParticleField'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <GridBackground />
      <GradientOrb color="blue" position="top-[-10%] right-[-5%]" size="w-[500px] h-[500px]" />
      <GradientOrb color="purple" position="bottom-[-10%] left-[-5%]" size="w-[400px] h-[400px]" />
      <ParticleField />

      <motion.div
        className="relative w-full max-w-5xl mx-auto text-center z-10"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={item} className="mb-8">
          <span className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-accent-blue border-glow">
            <Sparkles size={16} />
            AI-Powered Transformation
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-6"
        >
          Transform Your Business
          <br />
          with <span className="gradient-text text-glow">Intelligent AI</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10"
        >
          Digital engineering. Exceptional user experience. We help companies
          integrate AI, build intelligent prototypes, and design automated
          workflows that drive real business outcomes.
        </motion.p>

        <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <GradientButton href="https://app.lemcal.com/@fidisys/contact-us">
            Get Started <ArrowRight size={18} />
          </GradientButton>
          <GradientButton href="#services" variant="outline">
            Our Services
          </GradientButton>
        </motion.div>
      </motion.div>
    </section>
  )
}
