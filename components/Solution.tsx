'use client'

import { motion } from 'framer-motion'

const badges = [
  { label: 'High Protein', value: '12g per serving', icon: '💪' },
  { label: 'Low Sugar', value: '<2g per serving', icon: '🎯' },
  { label: 'Clean Ingredients', value: 'No junk, ever', icon: '🌿' },
  { label: 'Great Taste', value: 'Actually delicious', icon: '🔥' },
]

const flavors = [
  { name: 'Smoky Chipotle', description: 'Bold & smoky with a kick', color: 'bg-coral' },
  { name: 'Garlic Ranch', description: 'Creamy without the guilt', color: 'bg-clean/20' },
  { name: 'Honey Mustard', description: 'Sweet heat, real honey', color: 'bg-yellow-500/20' },
  { name: 'Buffalo Fire', description: 'Classic heat, more protein', color: 'bg-orange-500/20' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.15 },
  }),
}

export default function Solution() {
  return (
    <section data-testid="solution-section" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.h2
        className="font-heading text-4xl md:text-6xl font-bold text-center mb-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Sauce, upgraded
      </motion.h2>

      <motion.p
        className="text-center text-clean/60 text-lg mb-16 max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        Every bottle of Saus&apos;n is engineered for people who care about what goes in their body — without sacrificing flavor.
      </motion.p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-20">
        {badges.map((badge, i) => (
          <motion.div
            key={badge.label}
            className="bg-white/5 border border-electric/20 rounded-2xl p-6 text-center"
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="text-3xl mb-3">{badge.icon}</div>
            <h3 className="font-heading font-bold text-electric text-lg">{badge.label}</h3>
            <p className="text-clean/60 text-sm mt-1">{badge.value}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="bg-white/5 rounded-2xl p-8 md:p-12 mb-20"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h3 className="font-heading text-2xl font-bold text-center mb-8">The Macro Comparison</h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="border border-coral/30 rounded-xl p-6">
            <h4 className="font-heading font-bold text-coral mb-4">Regular BBQ Sauce (2 tbsp)</h4>
            <div className="space-y-2 text-clean/70">
              <p>Calories: <span className="text-coral font-bold">70</span></p>
              <p>Protein: <span className="text-coral font-bold">0g</span></p>
              <p>Sugar: <span className="text-coral font-bold">16g</span></p>
            </div>
          </div>
          <div className="border border-electric/30 rounded-xl p-6">
            <h4 className="font-heading font-bold text-electric mb-4">Saus&apos;n BBQ (2 tbsp)</h4>
            <div className="space-y-2 text-clean/70">
              <p>Calories: <span className="text-electric font-bold">45</span></p>
              <p>Protein: <span className="text-electric font-bold">12g</span></p>
              <p>Sugar: <span className="text-electric font-bold">1g</span></p>
            </div>
          </div>
        </div>
      </motion.div>

      <div>
        <h3 className="font-heading text-2xl font-bold text-center mb-8">The Lineup</h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {flavors.map((flavor, i) => (
            <motion.div
              key={flavor.name}
              data-testid="flavor-card"
              className={`${flavor.color} border border-white/10 rounded-2xl p-6`}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <h4 className="font-heading font-bold text-lg">{flavor.name}</h4>
              <p className="text-clean/60 text-sm mt-1">{flavor.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
