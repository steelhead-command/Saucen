'use client'

import { motion } from 'framer-motion'

const dataPoints = [
  { label: 'Condiment Market', value: '$25B+', description: 'Global condiment market size' },
  { label: 'Protein Product Growth', value: '8.5%', description: 'Annual CAGR in protein-enhanced foods' },
  { label: 'Fitness Consumers', value: '180M+', description: 'Active gym-goers in the US alone' },
  { label: 'Health Food Growth', value: '12%', description: 'YoY growth in health-conscious food sales' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.15 },
  }),
}

export default function Market() {
  return (
    <section data-testid="market-section" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.h2
        className="font-heading text-4xl md:text-6xl font-bold text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        The numbers
      </motion.h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-16">
        {dataPoints.map((point, i) => (
          <motion.div
            key={point.label}
            className="text-center"
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="font-heading text-4xl md:text-5xl font-bold text-electric">{point.value}</p>
            <p className="font-heading font-bold text-lg mt-2">{point.label}</p>
            <p className="text-clean/50 text-sm mt-1">{point.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        data-testid="market-insight"
        className="bg-electric/10 border border-electric/30 rounded-2xl p-8 md:p-12 text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-sm uppercase tracking-wider text-electric/80 mb-3">Key Insight</p>
        <p className="font-heading text-2xl md:text-3xl font-bold">
          The intersection of <span className="text-electric">fitness culture</span> and the{' '}
          <span className="text-coral">condiment market</span> is massively underserved.
        </p>
        <p className="text-clean/60 mt-4 max-w-2xl mx-auto">
          Millions of people eat chicken and rice every day. They track their macros religiously.
          But their sauce aisle has zero options that fit their lifestyle. Until now.
        </p>
      </motion.div>
    </section>
  )
}
