import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { works } from '@/constants/works'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { GradientButton } from '@/components/ui/GradientButton'


export function Works() {
  return (
    <Section id="works" background="dots">
      <SectionHeading
        title="Our Work"
        subtitle="Real-world projects we've built — now enhanced with AI capabilities"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {works.slice(0, 6).map((work, i) => (
          <motion.div
            key={work.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <GlassCard className="h-full flex flex-col group">
              <div className="h-44 rounded-xl mb-5 overflow-hidden relative bg-dark-800">
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover"
                />
                {work.link && (
                  <a
                    href={work.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-3 right-3 p-2 glass rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ExternalLink size={16} className="text-white" />
                  </a>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-3">
                {work.categories.map((cat) => (
                  <span
                    key={cat}
                    className={`text-xs font-medium rounded-full px-3 py-1 ${
                      cat === 'ai-enhanced'
                        ? 'text-accent-purple bg-accent-purple/10'
                        : 'text-accent-blue bg-accent-blue/10'
                    }`}
                  >
                    {cat === 'ui-ux' ? 'UI/UX' : cat === 'mobileapp' ? 'Mobile App' : cat === 'ai-enhanced' ? 'AI Enhanced' : 'Website'}
                  </span>
                ))}
              </div>

              <h3 className="text-lg font-semibold text-white mb-2">{work.title}</h3>
              <p className="text-sm text-gray-400 mb-4 flex-1">{work.description}</p>

              <div className="flex flex-wrap gap-2">
                {work.tags.map((tag) => (
                  <span
                    key={tag.title}
                    className="text-xs rounded-md px-2 py-1"
                    style={{
                      color: tag.color,
                      background: `${tag.color}15`,
                    }}
                  >
                    {tag.title}
                  </span>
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
        <GradientButton href="/works" variant="outline">
          Browse All Our Works <ArrowRight size={16} />
        </GradientButton>
      </motion.div>
    </Section>
  )
}
