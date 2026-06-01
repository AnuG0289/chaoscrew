"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface PetCardProps {
  name: string;
  gender: "male" | "female" | "unknown";
  species: "dog" | "bird";
  imageSrc: string;
  bio: string;
  tags: string[];
  accentColor: string; // Tailwind color class, e.g. "amber"
  index: number;
}

export default function PetCard({
  name,
  gender,
  species,
  imageSrc,
  bio,
  tags,
  accentColor,
  index,
}: PetCardProps) {
  const emoji = species === "dog" ? (gender === "male" ? "🐶" : "🐶") : "🐦";

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="bg-white rounded-3xl shadow-lg overflow-hidden flex flex-col"
    >
      {/* Pet photo */}
      <div className="relative w-full aspect-square bg-amber-50 overflow-hidden">
        {/* TODO: Replace imageSrc with /public/simba.jpg, /public/zelda.jpg, or /public/bird.jpg */}
        <Image
          src={imageSrc}
          alt={`Photo of ${name}`}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />

        {/* Name overlay badge */}
        <div className="absolute bottom-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-amber-900 font-black text-lg px-4 py-1.5 rounded-full shadow">
            {emoji} {name}
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className="p-6 flex flex-col gap-4 flex-1">
        <p className="text-amber-800/80 leading-relaxed text-sm">{bio}</p>

        {/* Personality tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {tags.map((tag) => (
            <span
              key={tag}
              className={`bg-${accentColor}-100 text-${accentColor}-800 text-xs font-semibold px-3 py-1 rounded-full border border-${accentColor}-200`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
