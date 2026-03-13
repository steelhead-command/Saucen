'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <header role="banner" className="relative min-h-screen flex flex-col items-center justify-center text-center px-6">
      <motion.h1
        className="font-heading text-7xl md:text-9xl font-bold tracking-tight text-clean"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        SAUS&apos;N
      </motion.h1>

      <motion.p
        className="mt-6 text-xl md:text-2xl text-clean/80 font-body"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        Sauce that hits your macros
      </motion.p>

      <motion.a
        href="#cta"
        className="mt-10 inline-block bg-coral hover:bg-coral/90 text-clean font-heading font-bold text-lg px-10 py-4 rounded-full transition-colors"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        GET THE DRIP
      </motion.a>

      <motion.div
        className="absolute bottom-10"
        aria-label="Scroll down"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-clean/50"
        >
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </motion.div>
    </header>
  )
}
