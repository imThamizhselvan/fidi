import { motion } from 'framer-motion'
import { Cpu, FlaskConical, Workflow, BrainCircuit, Database, MessageSquare, PenTool, Globe, Smartphone, ArrowRight, CheckCircle2 } from 'lucide-react'
import { services } from '@/constants/services'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { GradientButton } from '@/components/ui/GradientButton'

const iconMap: Record<string, React.ReactNode> = {
  Database: <Database size={32} />,
  Workflow: <Workflow size={32} />,
  FlaskConical: <FlaskConical size={32} />,
  Cpu: <Cpu size={32} />,
  MessageSquare: <MessageSquare size={32} />,
  BrainCircuit: <BrainCircuit size={32} />,
  PenTool: <PenTool size={32} />,
  Globe: <Globe size={32} />,
  Smartphone: <Smartphone size={32} />,
}

const colors = ['#00d4ff', '#7c3aed', '#FFB300', '#34D7FF', '#FF699B', '#C58CFF', '#FF699B', '#34D7FF', '#7c3aed']

export function Services() {
  return (
    <Section id="services" background="dots">
      <SectionHeading
        title="What We Do"
        subtitle="From mobile apps to core business systems, we develop reliable, scalable custom software and AI solutions to help you succeed"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <GlassCard className="h-full group">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                style={{ background: `${colors[i]}15`, color: colors[i] }}
              >
                {iconMap[service.icon]}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
              <p className="text-sm text-gray-400 mb-5 leading-relaxed">{service.description}</p>
              <div className="space-y-2.5">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2.5">
                    <CheckCircle2 size={14} style={{ color: colors[i] }} className="shrink-0" />
                    <span className="text-sm text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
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
