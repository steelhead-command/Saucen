'use client'

import { motion } from 'framer-motion'

export default function Brand() {
  return (
    <section data-testid="brand-section" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.h2
        className="font-heading text-4xl md:text-6xl font-bold text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Who we are
      </motion.h2>

      <div className="grid gap-12 md:grid-cols-2 mb-20">
        <motion.div
          data-testid="founder-story"
          className="bg-white/5 border border-white/10 rounded-2xl p-8"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-heading text-2xl font-bold text-coral mb-4">The Origin Story</h3>
          <p className="text-clean/70 leading-relaxed">
            Born in the kitchen of a fitness enthusiast who was tired of choosing between
            flavor and function. After years in the food industry, we realized nobody was
            making sauces for people who actually care about what they eat.
          </p>
          <p className="text-clean/70 leading-relaxed mt-4">
            So we built Saus&apos;n — real food, real protein, real flavor. No compromises.
          </p>
        </motion.div>

        <motion.div
          className="bg-white/5 border border-white/10 rounded-2xl p-8"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-heading text-2xl font-bold text-electric mb-4">Brand Voice</h3>
          <div className="space-y-4">
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-clean/50 text-xs uppercase tracking-wider mb-1">Instagram caption</p>
              <p className="text-clean italic">&ldquo;Your gym crush doesn&apos;t eat bland chicken. Neither should you.&rdquo;</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-clean/50 text-xs uppercase tracking-wider mb-1">Product label</p>
              <p className="text-clean italic">&ldquo;12g protein. 0g BS.&rdquo;</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-clean/50 text-xs uppercase tracking-wider mb-1">Tagline</p>
              <p className="text-clean italic">&ldquo;Sauce that hits your macros.&rdquo;</p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="bg-coral/10 border border-coral/30 rounded-2xl p-8 md:p-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="font-heading text-2xl font-bold text-center mb-6">
          Meet the Saus&apos;n customer
        </h3>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div>
            <p className="text-3xl mb-2">🏋️</p>
            <p className="font-heading font-bold">Fitness-first</p>
            <p className="text-clean/60 text-sm mt-1">Hits the gym 4-6x a week, tracks every macro</p>
          </div>
          <div>
            <p className="text-3xl mb-2">🍗</p>
            <p className="font-heading font-bold">Meal prep warrior</p>
            <p className="text-clean/60 text-sm mt-1">Sunday cook, weekday conquer — needs variety</p>
          </div>
          <div>
            <p className="text-3xl mb-2">🔍</p>
            <p className="font-heading font-bold">Label reader</p>
            <p className="text-clean/60 text-sm mt-1">Flips every bottle, knows what seed oils are</p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
