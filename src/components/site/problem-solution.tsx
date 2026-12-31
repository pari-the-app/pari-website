"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Users,
  HandCoins,
  Clock,
  X,
  Check,
  ArrowRight,
} from "lucide-react";

const OLD_WAY = [
  {
    icon: Phone,
    title: "Endless phone calls",
    desc: "Call five brokers, leave voicemails, hope someone shows up next week.",
  },
  {
    icon: Users,
    title: "Unverified labour",
    desc: "Strangers climbing your trees with no insurance, training, or accountability.",
  },
  {
    icon: HandCoins,
    title: "Wage disputes",
    desc: "Cash haggling at the gate. Workers leave underpaid, owners overcharged.",
  },
  {
    icon: Clock,
    title: "No-shows & delays",
    desc: "Workers cancel last-minute. Ripe coconuts rot on the tree for days.",
  },
];

const PARI_WAY = [
  "Tap to book — pick your service, tree count and preferred date in a few taps.",
  "Matched with admin-verified climbers near you — government ID checked, background-verified.",
  "Pricing is clear upfront — ₹70 per tree. No haggling, no inflated cash demands.",
  "Cash on Service — you pay 100% of the amount directly to the climber on completion.",
  "A 6-character completion code closes the order — shared only after work is done and payment is settled.",
];

export function ProblemSolution() {
  return (
    <section id="problem" className="relative py-20 sm:py-28 bg-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
            <span className="h-px w-8 bg-terracotta" />
            The Problem
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-bark tracking-tight">
            The harvest is ready.{" "}
            <span className="text-moss">The labour isn&apos;t.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-stone">
            For decades, Kerala&apos;s coconut, arecanut and pepper plantations
            have relied on word-of-mouth hiring, middle-men brokers, and
            cash-handshake deals. Workers show up late — or not at all. Wages
            are argued over at the gate. Trees go unharvested for weeks while
            ripe produce falls and rots. PARI was built to replace this chaos
            with a simple, transparent app — where the cash you pay goes
            straight into the climber&apos;s hands, and PARI takes no commission.
          </p>
        </div>

        {/* Two-column compare */}
        <div className="mt-12 grid lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Old way */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-[#D9CFB8] bg-cream-soft/60 p-6 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-clay/15 text-clay">
                <X className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-bark">
                The old way
              </h3>
            </div>
            <ul className="mt-6 space-y-5">
              {OLD_WAY.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span className="mt-0.5 inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-clay/10">
                    <item.icon className="h-4 w-4 text-clay" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-bark">
                      {item.title}
                    </div>
                    <div className="text-sm text-stone leading-relaxed mt-1">
                      {item.desc}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* PARI way */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-3xl border-2 border-moss bg-moss text-cream p-6 sm:p-8 overflow-hidden"
          >
            {/* Decorative leaf */}
            <div className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-leaf/30 blur-2xl" />

            <div className="relative flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream/15">
                <Check className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-semibold">
                The PARI way
              </h3>
            </div>
            <ul className="relative mt-6 space-y-5">
              {PARI_WAY.map((item, i) => (
                <li key={i} className="flex gap-4">
                  <span className="mt-0.5 inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-cream/10 text-xs font-bold">
                    {i + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-cream/95">
                    {item}
                  </p>
                </li>
              ))}
            </ul>

            <div className="relative mt-8 pt-6 border-t border-cream/15 flex items-center justify-between">
              <span className="text-sm text-cream/80">
                One app, end-to-end.
              </span>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-1.5 text-sm font-semibold hover:gap-2.5 transition-all"
              >
                See how it works
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
