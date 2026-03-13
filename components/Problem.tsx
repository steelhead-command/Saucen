'use client'

import { motion } from 'framer-motion'

const stats = [
  { label: 'The average BBQ sauce:', value: '16g sugar per serving' },
  { label: 'Ranch dressing:', value: '140 calories, 0g protein' },
  { label: 'Hot sauce:', value: 'flavor but zero nutrition' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.2 },
  }),
}

export default function Problem() {
  return (
    <section data-testid="problem-section" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.h2
        className="font-heading text-4xl md:text-6xl font-bold text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Your sauce is lying to you
      </motion.h2>

      <div className="grid gap-8 md:grid-cols-3">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center"
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="text-clean/60 text-sm uppercase tracking-wider mb-3">{stat.label}</p>
            <p className="font-heading text-2xl font-bold text-coral">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-16 bg-coral/10 border border-coral/30 rounded-2xl p-8 md:p-12"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1">
            <h3 className="font-heading text-xl font-bold text-coral mb-2">Regular Sauce</h3>
            <ul className="space-y-1 text-clean/60">
              <li className="text-coral">High fructose corn syrup</li>
              <li className="text-coral">Seed oils</li>
              <li className="text-coral">Artificial colors</li>
              <li>0g protein</li>
            </ul>
          </div>
          <div className="text-3xl font-bold text-electric">VS</div>
          <div className="flex-1">
            <h3 className="font-heading text-xl font-bold text-electric mb-2">Saus&apos;n</h3>
            <ul className="space-y-1 text-clean/60">
              <li className="text-electric">Real ingredients</li>
              <li className="text-electric">No seed oils</li>
              <li className="text-electric">Nothing artificial</li>
              <li className="text-electric">Packed with protein</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
