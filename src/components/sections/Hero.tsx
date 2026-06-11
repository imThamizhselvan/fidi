import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Sparkles, Bot, Database, Workflow, BrainCircuit, ChevronDown } from 'lucide-react'
import { GradientButton } from '@/components/ui/GradientButton'
import { RotatingText } from '@/components/ui/RotatingText'
import { AiTerminal } from '@/components/ui/AiTerminal'
import { GridBackground } from '@/components/backgrounds/GridBackground'
import { GradientOrb } from '@/components/backgrounds/GradientOrb'
import { ParticleField } from '@/components/backgrounds/ParticleField'
import { NeuralNetwork } from '@/components/backgrounds/NeuralNetwork'

const ROTATING_WORDS = ['AI Agents', 'RAG Pipelines', 'Intelligent Workflows']

const TECH_CHIPS = [
  { icon: <Bot size={14} />, label: 'AI Agents', position: 'top-[24%] left-[6%]', delay: 0, duration: 6 },
  { icon: <Database size={14} />, label: 'RAG', position: 'top-[38%] right-[7%]', delay: 1.2, duration: 7 },
  { icon: <Workflow size={14} />, label: 'Automation', position: 'bottom-[30%] left-[9%]', delay: 0.6, duration: 8 },
  { icon: <BrainCircuit size={14} />, label: 'LLM Apps', position: 'bottom-[22%] right-[10%]', delay: 1.8, duration: 6.5 },
]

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
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 })
  const chipX = useTransform(springX, (v) => v * 24)
  const chipY = useTransform(springY, (v) => v * 24)
  const bgX = useTransform(springX, (v) => v * -14)
  const bgY = useTransform(springY, (v) => v * -14)

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-6 pt-28 pb-20 overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      <motion.div className="absolute inset-0" style={{ x: bgX, y: bgY }}>
        <GridBackground />
        <NeuralNetwork />
        <GradientOrb color="blue" position="top-[-10%] right-[-5%]" size="w-[500px] h-[500px]" />
        <GradientOrb color="purple" position="bottom-[-10%] left-[-5%]" size="w-[400px] h-[400px]" />
        <GradientOrb color="cyan" position="top-[40%] left-[30%]" size="w-[300px] h-[300px]" />
      </motion.div>
      <ParticleField />

      {/* Top aurora glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[460px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(0, 212, 255, 0.14), rgba(124, 58, 237, 0.06) 45%, transparent 70%)',
        }}
      />

      {/* Light beams traveling along the grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute h-px w-48"
          style={{
            top: '28%',
            background: 'linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.5), transparent)',
            animation: 'beam-x 8s linear 0s infinite',
          }}
        />
        <div
          className="absolute h-px w-48"
          style={{
            top: '72%',
            background: 'linear-gradient(90deg, transparent, rgba(124, 58, 237, 0.5), transparent)',
            animation: 'beam-x 11s linear 4s infinite',
          }}
        />
        <div
          className="absolute w-px h-48"
          style={{
            left: '16%',
            background: 'linear-gradient(180deg, transparent, rgba(124, 58, 237, 0.45), transparent)',
            animation: 'beam-y 9s linear 2s infinite',
          }}
        />
        <div
          className="absolute w-px h-48"
          style={{
            left: '84%',
            background: 'linear-gradient(180deg, transparent, rgba(0, 212, 255, 0.45), transparent)',
            animation: 'beam-y 10s linear 6s infinite',
          }}
        />
      </div>

      {/* Floating tech chips */}
      <motion.div className="absolute inset-0 hidden lg:block pointer-events-none" style={{ x: chipX, y: chipY }}>
        {TECH_CHIPS.map((chip) => (
          <motion.span
            key={chip.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1 + chip.delay * 0.4 }}
            className={`absolute ${chip.position} inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-xs text-gray-300 border-glow`}
            style={{ animation: `float ${chip.duration}s ease-in-out ${chip.delay}s infinite` }}
          >
            <span className="text-accent-blue">{chip.icon}</span>
            {chip.label}
          </motion.span>
        ))}
      </motion.div>

      <motion.div
        className="relative w-full max-w-5xl mx-auto text-center z-10"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={item} className="mb-8">
          <span className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-accent-blue border-glow">
            <span
              className="w-2 h-2 rounded-full bg-accent-blue"
              style={{ animation: 'pulse-glow 1.8s ease-in-out infinite' }}
            />
            <Sparkles size={16} />
            Next-Gen AI Engineering
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-6"
        >
          Transform Your Business
          <br />
          <RotatingText words={ROTATING_WORDS} />
        </motion.h1>

        <motion.p
          variants={item}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10"
        >
          Digital engineering. Exceptional user experience. We help companies
          integrate AI, build intelligent prototypes, and design automated
          workflows that drive real business outcomes.
        </motion.p>

        <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <GradientButton href="https://app.lemcal.com/@fidisys/contact-us">
            Get Started <ArrowRight size={18} />
          </GradientButton>
          <GradientButton href="#services" variant="outline">
            Our Services
          </GradientButton>
        </motion.div>

        <motion.div variants={item} className="max-w-xl mx-auto">
          <AiTerminal />
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#services"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-500 hover:text-accent-blue transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        aria-label="Scroll to services"
      >
        <ChevronDown size={24} style={{ animation: 'float 2s ease-in-out infinite' }} />
      </motion.a>
    </section>
  )
}
