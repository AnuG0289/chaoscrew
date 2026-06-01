"use client";

import { motion } from "framer-motion";
import PetCard from "./PetCard";

const pets = [
  {
    name: "Simba",
    gender: "male" as const,
    species: "dog" as const,
    imageSrc: "/Simba.jpg",
    bio: `WANTED: Goes by "Simba." Last seen trotting away with your left shoe and approximately zero regret.
    This golden menace has perfected the art of looking angelic precisely 0.3 seconds after committing a felony.
    He will steal your snacks, your spot on the sofa, and eventually your entire heart — in that order.
    Authorities warn he is extremely dangerous to anyone allergic to being covered in fur and unconditional love.`,
    tags: ["Professional Sock Thief", "Zoomies Champion", "World-Class Beggar"],
    accentColor: "amber",
    index: 0,
  },
  {
    name: "Zelda",
    gender: "female" as const,
    species: "dog" as const,
    imageSrc: "/Zelda.jpg",
    bio: `WANTED: Answers to "Zelda," "No Zelda," and "ZELDA WHAT DID YOU DO."
    She operates with the strategic precision of a four-legged criminal mastermind — every stolen treat,
    every torn pillow, every muddy paw print on the white couch is carefully calculated.
    Witnesses describe her as "unbearably cute" and "completely unrepentant."
    If found, do not approach without belly rubs and at least two treats as an offering.`,
    tags: ["Chaos Architect", "Cuddle Assassin", "Pillow Destroyer"],
    accentColor: "rose",
    index: 1,
  },
  {
    name: "The Pigeons",
    gender: "unknown" as const,
    species: "bird" as const,
    imageSrc: "/Pigenons.jpg",
    bio: `Nobody asked for a bird. Nobody needed a bird. And yet — here we are.
    This feathered little gremlin has decided that 6 AM is the perfect time for a concert,
    that your earring is a chew toy, and that the chaos the dogs cause is frankly amateur hour.
    Bird doesn't follow rules. Bird IS the rules. Somewhere between a tiny dinosaur and a chaos goblin with wings,
    Bird is living proof that small creatures can have absolutely unhinged energy.`,
    tags: ["6AM DJ Set", "Certified Gremlin", "Feathered Anarchist"],
    accentColor: "sky",
    index: 2,
  },
];

export default function PetsSection() {
  return (
    <section id="pets" className="py-24 px-4 bg-amber-50/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-amber-900 mb-4">
            The Suspects 🕵️
          </h2>
          <p className="text-amber-900 text-lg max-w-xl mx-auto">
            Three animals. One home. Infinite damage. Meet the crew.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pets.map((pet) => (
            <PetCard key={pet.name} {...pet} />
          ))}
        </div>
      </div>
    </section>
  );
}
