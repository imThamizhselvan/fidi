import { motion } from 'framer-motion'
import { Search, PenTool, Code, Rocket } from 'lucide-react'
import { processSteps } from '@/constants/process'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'

const iconMap: Record<string, React.ReactNode> = {
  Search: <Search size={24} />,
  PenTool: <PenTool size={24} />,
  Code: <Code size={24} />,
  Rocket: <Rocket size={24} />,
}

export function Process() {
  return (
    <Section id="process">
      <SectionHeading
        title="How We Work"
        subtitle="A proven process that transforms ideas into production-ready AI solutions"
      />

      <div className="relative">
        <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-accent-blue via-accent-purple to-accent-blue opacity-30" />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative z-10 w-16 h-16 rounded-full gradient-border bg-dark-900 flex items-center justify-center text-accent-blue mb-6">
                {iconMap[step.icon]}
              </div>

              <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-gray-400 max-w-[220px]">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}
