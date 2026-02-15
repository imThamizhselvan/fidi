import { motion } from 'framer-motion'
import { technologies } from '@/constants/technologies'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'

const categoryLabels: Record<string, string> = {
  languages: 'Languages',
  frameworks: 'Frameworks & Libraries',
  platforms: 'Platforms',
  tools: 'Infrastructure & Tools',
}

const categoryOrder = ['languages', 'frameworks', 'platforms', 'tools'] as const

export function Technologies() {
  return (
    <Section id="technologies">
      <SectionHeading
        title="Our Tech Stack"
        subtitle="We leverage the most powerful AI and engineering tools to build your solutions"
      />

      <div className="space-y-10">
        {categoryOrder.map((category) => {
          const techs = technologies.filter((t) => t.category === category)
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">
                {categoryLabels[category]}
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {techs.map((tech) => (
                  <motion.span
                    key={tech.name}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="glass-card rounded-full px-5 py-2.5 text-sm font-medium text-gray-300 cursor-default"
                  >
                    {tech.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}
