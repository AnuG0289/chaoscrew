"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const galleryItems = [
  { id: 1, label: "The whole family 🏡", imageSrc: "/family-temple.jpg" },
  { id: 2, label: "Nap time champion 😴", imageSrc: "/dog-napping.jpg" },
  { id: 3, label: "The pigeons in their palace 🐦", imageSrc: "/pigeons-coop-1..jpg" },
  { id: 4, label: "Pigeon lookout duty 🐦", imageSrc: "/pigeons-coop-2.jpg" },
  { id: 5, label: "Sofa takeover 🐶🐶", imageSrc: "/dog-sofa..jpg" },
  { id: 6, label: "Both dogs together 🐾", imageSrc: "/both-dogs.jpg" },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-amber-900 mb-4">
            The Evidence 📸
          </h2>
          <p className="text-amber-900 text-lg max-w-xl mx-auto">
            A collection of moments they almost looked innocent.
          </p>
        </motion.div>

        {/* Responsive masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
              className="relative rounded-2xl overflow-hidden bg-amber-50 shadow-md group aspect-square"
            >
              {/* TODO: Replace with: <Image src={`/${item.hint}`} ... /> */}
              <Image
                src={item.imageSrc}
                alt={item.label}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw"
              />

              {/* Label overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white text-sm font-semibold">{item.label}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
