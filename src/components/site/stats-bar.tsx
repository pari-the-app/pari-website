"use client";

import { motion } from "framer-motion";
import { IndianRupee, TreePalm, MapPin, HandCoins } from "lucide-react";

const FACTS = [
  {
    icon: IndianRupee,
    value: "₹70",
    label: "Per tree, flat",
    sub: "Tree-plucking services · no haggling",
  },
  {
    icon: TreePalm,
    value: "1–60",
    label: "Trees per booking",
    sub: "60+ trees handled via Bulk Orders",
  },
  {
    icon: MapPin,
    value: "8.5 km",
    label: "Matching radius",
    sub: "Matched with climbers near you",
  },
  {
    icon: HandCoins,
    value: "100%",
    label: "Cash to the climber",
    sub: "Cash on Service · PARI takes no commission",
  },
];

export function StatsBar() {
  return (
    <section className="relative py-12 sm:py-16 bg-moss text-cream">
      {/* Soft organic texture */}
      <div className="pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay">
        <div className="absolute -top-20 left-10 h-40 w-40 rounded-full bg-leaf/40 blur-2xl" />
        <div className="absolute bottom-0 right-20 h-52 w-52 rounded-full bg-olive/40 blur-2xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {FACTS.map((fact, i) => (
            <motion.div
              key={fact.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center sm:text-left"
            >
              <div className="inline-flex sm:flex h-10 w-10 items-center justify-center rounded-xl bg-cream/10 backdrop-blur mb-3">
                <fact.icon className="h-5 w-5" strokeWidth={2} />
              </div>
              <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
                {fact.value}
              </div>
              <div className="mt-1 text-sm font-medium text-cream/90">
                {fact.label}
              </div>
              <div className="mt-0.5 text-xs text-cream/60">{fact.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
