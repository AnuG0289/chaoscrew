"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      {/* Decorative background blobs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse delay-700" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block text-6xl mb-6 animate-bounce">🐾</span>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-amber-900 mb-6 leading-none">
            Meet the
            <span className="block text-orange-500">Chaos Crew</span>
          </h1>

          <p className="text-xl md:text-2xl text-amber-800/80 max-w-2xl mx-auto mb-4 leading-relaxed">
            Two dogs and two pigeons walked into a home —<br className="hidden md:block" />
            <span className="font-semibold text-orange-600">the furniture never stood a chance.</span>
          </p>

          <p className="text-base md:text-lg text-amber-900 max-w-xl mx-auto mb-12">
            Introducing Simba, Zelda &amp; the Pigeons — collectively responsible for more
            missing socks, suspicious noises, and chaotic joy than should be legally allowed.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-wrap gap-3 justify-center"
        >
          {["🐶 Simba", "🐶 Zelda", "🐦 The Pigeons"].map((pet) => (
            <span
              key={pet}
              className="bg-white/70 backdrop-blur-sm border border-amber-200 text-amber-800 px-5 py-2 rounded-full text-sm font-semibold shadow-sm"
            >
              {pet}
            </span>
          ))}
        </motion.div>

        <motion.a
          href="#pets"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="inline-block mt-14 text-amber-600 animate-bounce"
          aria-label="Scroll to meet the pets"
        >
          <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.a>
      </div>
    </section>
  );
}
