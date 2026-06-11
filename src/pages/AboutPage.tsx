import { motion } from 'framer-motion'
import { Youtube, Linkedin, Rocket } from 'lucide-react'
import { stats } from '@/constants/company'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { GlassCard } from '@/components/ui/GlassCard'
import { GradientOrb } from '@/components/backgrounds/GradientOrb'

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export function AboutPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <section className="relative px-6 py-20 overflow-hidden">
        <GradientOrb color="blue" position="top-[-10%] right-[-5%]" size="w-[500px] h-[500px]" />
        <GradientOrb color="purple" position="bottom-[-20%] left-[-10%]" size="w-[400px] h-[400px]" />

        <motion.div
          className="relative max-w-4xl mx-auto text-center z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Delivering the best,{' '}
            <span className="gradient-text text-glow">TOGETHER.</span>
          </h1>
        </motion.div>
      </section>

      {/* Highlights */}
      <section id="highlights" className="px-6 py-16 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Highlights</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We are a family filled with talented experts that help global brands, enterprises,
            mid-size businesses and startups with innovative solutions.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-6"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {stats.map((stat, i) => (
            <motion.div key={stat.label} variants={fadeUp}>
              <GlassCard className="text-center py-8" hoverGlow={false}>
                <div
                  className="text-4xl md:text-5xl font-bold mb-2"
                  style={{ color: i % 2 === 0 ? '#00d4ff' : '#7c3aed' }}
                >
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* FidiShow */}
      <section id="fidishow" className="px-6 py-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-4xl font-bold gradient-text">fidi</span>
              <span className="text-4xl font-bold text-white">show</span>
            </div>
            <p className="text-sm text-gray-500 mb-4">Podcast by Fidisys</p>
            <p className="text-gray-400 leading-relaxed mb-6">
              FidiShow is our startup technology podcast/webinar series where we discuss
              thought provoking ideas with the technologists, CEOs, and leaders of the tech industry.
            </p>
            <a
              href="https://www.youtube.com/channel/UCkw8oNfnBB23zci9XCzeoEA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent-blue hover:text-white transition-colors"
            >
              <Youtube size={20} />
              Watch on YouTube
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="aspect-video flex items-center justify-center">
              <Youtube size={64} className="text-accent-blue/30" />
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* Friday at Fidisys */}
      <section id="fridayatfidisys" className="px-6 py-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:order-2"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">#FridayAtFidisys</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              All work and no play makes Jack a dull boy! So we encourage all our employees
              to do interesting things outside of their work and share their stories every Friday.
              Stay tuned on LinkedIn to see our weekly updates.
            </p>
            <a
              href="https://www.linkedin.com/company/fidisys"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent-blue hover:text-white transition-colors"
            >
              <Linkedin size={20} />
              View on LinkedIn
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:order-1"
          >
            <GlassCard className="aspect-video flex items-center justify-center">
              <Linkedin size={64} className="text-accent-purple/30" />
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* StartAppShow */}
      <section id="startappshow" className="px-6 py-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">#StartAppShow</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Our LinkedIn series featuring exciting and emerging apps and their stories
              in the tech industry from across the world. Follow along to discover the
              products and founders shaping what&apos;s next.
            </p>
            <a
              href="https://www.linkedin.com/company/fidisys"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent-blue hover:text-white transition-colors"
            >
              <Linkedin size={20} />
              Follow on LinkedIn
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="aspect-video flex items-center justify-center">
              <Rocket size={64} className="text-accent-blue/30" />
            </GlassCard>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
