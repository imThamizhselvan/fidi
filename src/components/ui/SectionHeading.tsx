import { motion } from 'framer-motion'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  centered?: boolean
  glow?: boolean
}

export function SectionHeading({ title, subtitle, centered = true, glow = false }: SectionHeadingProps) {
  return (
    <motion.div
      className={`mb-16 ${centered ? 'text-center' : ''}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
    >
      <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${glow ? 'text-glow' : ''}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg text-gray-400 max-w-2xl ${centered ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
