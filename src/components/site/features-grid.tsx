"use client";

import { motion } from "framer-motion";
import {
  CalendarClock,
  MapPin,
  HandCoins,
  ShieldCheck,
  Languages,
  TreePalm,
  HeartHandshake,
  KeyRound,
  Bell,
} from "lucide-react";

const FEATURES = [
  {
    icon: CalendarClock,
    title: "Simple booking",
    desc: "Pick your service, enter the tree count, choose a preferred date and your address — a few taps and the order is placed.",
    accent: "moss",
  },
  {
    icon: TreePalm,
    title: "Four harvest services",
    desc: "Coconut Plucking, Arecanut Plucking, Pepper Plucking, or Coconut Takeaway — with bulk orders for 60+ trees.",
    accent: "leaf",
  },
  {
    icon: MapPin,
    title: "Nearby climber matching",
    desc: "Your booking is matched with approved climbers within an 8.5 km radius of your property, with availability synced live.",
    accent: "olive",
  },
  {
    icon: HandCoins,
    title: "Cash on Service",
    desc: "You pay 100% of the order amount directly to the climber in cash upon satisfactory completion — no middleman, no deductions.",
    accent: "terracotta",
  },
  {
    icon: HeartHandshake,
    title: "100% to the climber",
    desc: "PARI takes no commission. The entire cash payment goes from your hand straight to the climber's hand.",
    accent: "clay",
  },
  {
    icon: ShieldCheck,
    title: "Verified climbers",
    desc: "Every climber submits a government ID (Driving License, Voter ID, or PAN Card) and passes identity verification before admin approval.",
    accent: "moss",
  },
  {
    icon: KeyRound,
    title: "6-character completion code",
    desc: "The order closes only when you share your code — after the work is finished and payment is settled. Both sides are protected.",
    accent: "leaf",
  },
  {
    icon: Bell,
    title: "Push notifications",
    desc: "Get notified the moment an order is accepted, cancelled, completed, or a worker application is approved.",
    accent: "olive",
  },
  {
    icon: Languages,
    title: "English + Malayalam",
    desc: "Use the app in English or Malayalam — built for Kerala's tree owners and climbers on both sides of the job.",
    accent: "terracotta",
  },
];

const ACCENT_MAP: Record<string, { bg: string; text: string }> = {
  moss: { bg: "bg-moss/10", text: "text-moss" },
  leaf: { bg: "bg-leaf/10", text: "text-leaf" },
  olive: { bg: "bg-olive/15", text: "text-olive" },
  terracotta: { bg: "bg-terracotta/10", text: "text-terracotta" },
  clay: { bg: "bg-clay/10", text: "text-clay" },
};

export function FeaturesGrid() {
  return (
    <section id="features" className="relative py-20 sm:py-28 bg-cream paper-texture">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
            <span className="h-px w-8 bg-terracotta" />
            What&apos;s inside
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-bark tracking-tight">
            Everything a harvest day needs,{" "}
            <span className="brush-underline text-moss">in one app</span>.
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-stone">
            From the first booking tap to the completion code that closes the
            order, PARI handles matching, notifications and verification — so
            tree owners and climbers can focus on the work, not the logistics.
            And because PARI takes no commission, every rupee of your cash
            payment goes to the hands that climbed.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-12 sm:mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {FEATURES.map((feature, i) => {
            const accent = ACCENT_MAP[feature.accent];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                className="group relative rounded-2xl border border-[#D9CFB8] bg-cream-soft p-6 hover:shadow-[0_18px_40px_-24px_rgba(43,33,24,0.25)] hover:border-moss/40 transition-all duration-300"
              >
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${accent.bg} ${accent.text} mb-4 transition-transform group-hover:scale-105`}
                >
                  <feature.icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-bark leading-snug">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  {feature.desc}
                </p>
                <div className="absolute top-6 right-6 text-[10px] font-mono text-stone/40">
                  0{i + 1}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
