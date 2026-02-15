import { motion } from 'framer-motion'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { clients } from '@/constants/clients'

export function Clients() {
  return (
    <Section id="clients">
      <SectionHeading
        title="Our Clients"
        subtitle="Delivering exceptional value to our beloved clients. We don't just work as a vendor — we work as a partner."
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        {clients.map((client, i) => (
          <motion.div
            key={client.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="glass-card rounded-xl p-6 flex items-center justify-center h-24 hover:border-accent-blue/30 transition-colors"
          >
            <img
              src={client.logo}
              alt={client.name}
              className="max-h-12 max-w-full object-contain brightness-0 invert opacity-70 hover:opacity-100 transition-opacity"
            />
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
