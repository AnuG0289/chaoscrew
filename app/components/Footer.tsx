"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-amber-900 text-amber-100 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center"
      >
        <div className="flex justify-center gap-4 text-3xl mb-6">
          <span>🐶</span>
          <span>🐶</span>
          <span>🐦</span>
        </div>

        <p className="text-2xl font-black mb-2">
          Made with ❤️ for Simba, Zelda &amp; the Pigeons
        </p>
        <p className="text-amber-300/70 text-sm mb-8">
          Three pets. Infinite chaos. A whole lot of love.
        </p>

        <div className="flex justify-center gap-6 text-amber-300/50 text-sm">
          <a href="#pets" className="hover:text-amber-200 transition-colors">
            Meet the Crew
          </a>
          <span>·</span>
          <a href="#gallery" className="hover:text-amber-200 transition-colors">
            Gallery
          </a>
          <span>·</span>
          <a href="#stats" className="hover:text-amber-200 transition-colors">
            Fun Stats
          </a>
        </div>

        <p className="text-amber-900/50 text-xs mt-8">
          No furniture was harmed in the making of this website. (That&apos;s a lie.)
        </p>
      </motion.div>
    </footer>
  );
}
