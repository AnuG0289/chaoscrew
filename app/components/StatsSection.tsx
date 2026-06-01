"use client";

import { motion } from "framer-motion";

interface StatItem {
  label: string;
  value: string;
}

interface PetStats {
  name: string;
  emoji: string;
  color: string;
  stats: StatItem[];
}

const petStats: PetStats[] = [
  {
    name: "Simba",
    emoji: "🐶",
    color: "amber",
    stats: [
      { label: "Shoes destroyed", value: "14" },
      { label: "Innocent faces pulled", value: "∞" },
      { label: "Forbidden zones entered", value: "All of them" },
      { label: "Fetch balls retrieved", value: "3 (he keeps the rest)" },
      { label: "Naps taken today", value: "6" },
      { label: "Hearts stolen", value: "Everyone's" },
    ],
  },
  {
    name: "Zelda",
    emoji: "🐶",
    color: "rose",
    stats: [
      { label: "Pillows eviscerated", value: "9" },
      { label: "Mid-zoomies collisions", value: "47" },
      { label: "Times faked being asleep", value: "∞" },
      { label: "Treats negotiated", value: "352" },
      { label: "Suspicious mud sources", value: "Unknown" },
      { label: "Cuddles given", value: "Uncountable" },
    ],
  },
  {
    name: "The Pigeons",
    emoji: "🐦",
    color: "sky",
    stats: [
      { label: "Unsolicited 6AM concerts", value: "365" },
      { label: "Things screamed at for no reason", value: "Everything" },
      { label: "Earrings stolen", value: "8" },
      { label: "Dog ears nibbled", value: "Too many" },
      { label: "Seeds flung on floor", value: "A lot" },
      { label: "Times been weirdly adorable", value: "Constantly" },
    ],
  },
];

// Color map since Tailwind needs static class names
const colorMap: Record<string, { bg: string; text: string; border: string; badge: string; badgeText: string }> = {
  amber: {
    bg: "bg-amber-50",
    text: "text-amber-900",
    border: "border-amber-200",
    badge: "bg-amber-400",
    badgeText: "text-amber-950",
  },
  rose: {
    bg: "bg-rose-50",
    text: "text-rose-900",
    border: "border-rose-200",
    badge: "bg-rose-400",
    badgeText: "text-rose-950",
  },
  sky: {
    bg: "bg-sky-50",
    text: "text-sky-900",
    border: "border-sky-200",
    badge: "bg-sky-400",
    badgeText: "text-sky-950",
  },
};

export default function StatsSection() {
  return (
    <section id="stats" className="py-24 px-4 bg-amber-50/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-amber-900 mb-4">
            Fun Stats 📊
          </h2>
          <p className="text-amber-900 text-lg max-w-xl mx-auto">
            Totally scientific. Absolutely peer-reviewed. 100% made up.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {petStats.map((pet, petIndex) => {
            const c = colorMap[pet.color];
            return (
              <motion.div
                key={pet.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: petIndex * 0.15 }}
                className={`${c.bg} rounded-3xl border ${c.border} p-6 shadow-sm`}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-4xl">{pet.emoji}</span>
                  <h3 className={`text-2xl font-black ${c.text}`}>{pet.name}</h3>
                </div>

                {/* Stats list */}
                <div className="space-y-3">
                  {pet.stats.map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: petIndex * 0.15 + i * 0.07 }}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className={`text-sm ${c.text} font-medium leading-tight`}>
                        {stat.label}
                      </span>
                      <span
                        className={`${c.badge} ${c.badgeText} ${stat.value === "∞" ? "text-lg" : "text-xs"} font-black px-2.5 py-1 rounded-full shrink-0 leading-none`}
                      >
                        {stat.value}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
