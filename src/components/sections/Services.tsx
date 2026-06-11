import { motion } from 'framer-motion'
import { Cpu, FlaskConical, Workflow, BrainCircuit, Database, MessageSquare, PenTool, Globe, Smartphone, ArrowRight, CheckCircle2 } from 'lucide-react'
import { services } from '@/constants/services'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GradientButton } from '@/components/ui/GradientButton'

const iconMap: Record<string, React.ReactNode> = {
  Database: <Database size={26} />,
  Workflow: <Workflow size={26} />,
  FlaskConical: <FlaskConical size={26} />,
  Cpu: <Cpu size={26} />,
  MessageSquare: <MessageSquare size={26} />,
  BrainCircuit: <BrainCircuit size={26} />,
  PenTool: <PenTool size={22} />,
  Globe: <Globe size={22} />,
  Smartphone: <Smartphone size={22} />,
}

const AI_COLORS = ['#00d4ff', '#7c3aed', '#FFB300', '#34D7FF', '#FF699B', '#C58CFF']
const ENG_COLORS = ['#FF699B', '#34D7FF', '#C58CFF']

export function Services() {
  const aiServices = services.slice(0, 6)
  const engineeringServices = services.slice(6)

  return (
    <Section id="services" background="dots">
      <SectionHeading
        title="What We Do"
        subtitle="From mobile apps to core business systems, we develop reliable, scalable custom software and AI solutions to help you succeed"
      />

      {/* AI services */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {aiServices.map((service, i) => {
          const color = AI_COLORS[i]
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="group relative h-full glass-card rounded-2xl p-7 overflow-hidden transition-transform duration-300 hover:-translate-y-1 flex flex-col">
                {/* Corner glow */}
                <div
                  className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-[64px] opacity-20 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none"
                  style={{ background: color }}
                />
                {/* Watermark number */}
                <span className="absolute top-5 right-6 text-5xl font-bold text-white/5 select-none">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 ring-1"
                  style={{
                    background: `${color}12`,
                    color,
                    boxShadow: `0 0 24px ${color}25`,
                    ['--tw-ring-color' as string]: `${color}40`,
                  }}
                >
                  {iconMap[service.icon]}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-5">{service.description}</p>

                <div className="mt-auto flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-gray-300"
                    >
                      <CheckCircle2 size={12} style={{ color }} className="shrink-0" />
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Engineering services — compact strip */}
      <motion.p
        className="mt-14 mb-5 text-center text-sm uppercase tracking-[0.2em] text-gray-500"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Plus full-stack product engineering
      </motion.p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {engineeringServices.map((service, i) => {
          const color = ENG_COLORS[i]
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div
                className="group h-full glass-card rounded-xl p-5 flex items-start gap-4 transition-transform duration-300 hover:-translate-y-1"
                style={{ borderLeft: `2px solid ${color}55` }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: `${color}12`, color }}
                >
                  {iconMap[service.icon]}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1">{service.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {service.features.join(' · ')}
                  </p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <motion.div
        className="mt-12 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <GradientButton href="/services" variant="outline">
          Explore All Services <ArrowRight size={16} />
        </GradientButton>
      </motion.div>
    </Section>
  )
}
