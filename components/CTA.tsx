'use client'

import { useState, FormEvent } from 'react'
import { motion } from 'framer-motion'

export default function CTA() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="cta" data-testid="cta-section" className="py-24 px-6 max-w-3xl mx-auto text-center">
      <motion.h2
        className="font-heading text-4xl md:text-6xl font-bold mb-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Let&apos;s talk
      </motion.h2>

      <motion.p
        className="text-clean/60 text-lg mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        Interested in investing in the future of condiments? Request our pitch deck.
      </motion.p>

      {submitted ? (
        <motion.div
          className="bg-electric/10 border border-electric/30 rounded-2xl p-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <p className="font-heading text-2xl font-bold text-electric">Thank you!</p>
          <p className="text-clean/60 mt-2">We&apos;ll send the pitch deck to your inbox shortly.</p>
        </motion.div>
      ) : (
        <motion.form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <input
            type="email"
            required
            placeholder="Your email address"
            className="flex-1 bg-white/5 border border-white/20 rounded-full px-6 py-4 text-clean placeholder:text-clean/40 focus:outline-none focus:border-electric transition-colors"
          />
          <button
            type="submit"
            className="bg-coral hover:bg-coral/90 text-clean font-heading font-bold px-8 py-4 rounded-full transition-colors whitespace-nowrap"
          >
            Request Pitch Deck
          </button>
        </motion.form>
      )}

      <motion.div
        className="mt-16 pt-8 border-t border-white/10 text-clean/40 text-sm"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        <p>hello@sausn.com &middot; Built with ambition in 2026</p>
      </motion.div>
    </section>
  )
}
