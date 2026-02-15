import { motion } from 'framer-motion'
import { Section } from '@/components/layout/Section'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { stats } from '@/constants/company'

export function About() {
  return (
    <Section id="about" background="grid">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">About Fidisys</h2>
          </motion.div>

          <div className="space-y-4 text-gray-400 leading-relaxed">
            <p>
              Born from years of building world-class software, Fidisys has evolved into a
              dedicated AI solutions company. We combine deep engineering expertise with
              cutting-edge AI capabilities to help businesses unlock their full potential.
            </p>
            <p>
              Our team of AI engineers, data scientists, and product strategists work together
              to deliver solutions that are not just technically impressive, but genuinely
              transformative for your business operations and customer experiences.
            </p>
          </div>

          <div className="mt-8 glass rounded-xl p-5 border-l-2 border-accent-blue">
            <p className="text-white font-medium italic">
              &ldquo;Our mission is to democratize AI and make intelligent solutions accessible
              to every business, regardless of size or technical maturity.&rdquo;
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid grid-cols-2 gap-6">
            {stats.slice(0, 4).map((stat, i) => (
              <div
                key={stat.label}
                className="glass-card rounded-xl p-6 text-center"
                style={{
                  borderTop: `2px solid ${i % 2 === 0 ? '#00d4ff' : '#7c3aed'}`,
                }}
              >
                <div className="text-4xl font-bold text-white mb-2">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  )
}
