import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { works, workCategories } from '@/constants/works'
import { GlassCard } from '@/components/ui/GlassCard'
import { GradientOrb } from '@/components/backgrounds/GradientOrb'


export function WorksPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = activeCategory === 'all'
    ? works
    : works.filter((w) => w.categories.includes(activeCategory))

  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <section className="relative px-6 py-20 overflow-hidden">
        <GradientOrb color="blue" position="top-[-10%] left-[-5%]" size="w-[400px] h-[400px]" />
        <GradientOrb color="purple" position="bottom-[-20%] right-[-10%]" size="w-[500px] h-[500px]" />

        <motion.div
          className="relative max-w-4xl mx-auto text-center z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our <span className="gradient-text text-glow">Works</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            We design and develop beautiful applications, experiences and brands that break the barriers
            of time and burn into the memories of customers.
          </p>
        </motion.div>
      </section>

      {/* Filter */}
      <section className="px-6 max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {workCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-accent-blue to-accent-purple text-white shadow-[0_0_20px_rgba(0,212,255,0.2)]'
                  : 'glass-card text-gray-400 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 pb-20 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((work, i) => (
              <motion.div
                key={work.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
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
                        className="text-xs font-medium text-accent-blue bg-accent-blue/10 rounded-full px-3 py-1"
                      >
                        {cat === 'ui-ux' ? 'UI/UX' : cat === 'mobileapp' ? 'Mobile App' : 'Website'}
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
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Dribbble CTA */}
      <section className="px-6 pb-20 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard className="py-10">
            <p className="text-gray-400 mb-4">Follow us on</p>
            <a
              href="https://dribbble.com/fidisys"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl font-bold gradient-text hover:text-glow transition-all"
            >
              Dribbble
            </a>
          </GlassCard>
        </motion.div>
      </section>
    </div>
  )
}
