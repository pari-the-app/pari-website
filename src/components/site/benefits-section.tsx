"use client";

import { motion } from "framer-motion";
import {
  HandCoins,
  HeartHandshake,
  ShieldCheck,
  KeyRound,
  ArrowRight,
  Check,
} from "lucide-react";

const BENEFITS = [
  {
    icon: HandCoins,
    title: "Cash on Service",
    desc: "You pay 100% of the order amount directly to the climber in cash upon satisfactory completion. No middleman, no deductions, no waiting.",
  },
  {
    icon: HeartHandshake,
    title: "100% to the climber, no commission",
    desc: "PARI takes no commission. The entire cash payment goes from the tree owner's hand straight to the climber's hand.",
  },
  {
    icon: KeyRound,
    title: "Completion-code protection",
    desc: "An order closes only when the customer shares their 6-character code — after the work is finished and payment is settled. Both sides are protected.",
  },
  {
    icon: ShieldCheck,
    title: "Verified, approved climbers",
    desc: "Every climber submits a government ID (Driving License, Voter ID, or PAN Card) and passes identity and background verification before admin approval.",
  },
];

export function BenefitsSection() {
  return (
    <section id="money" className="relative py-20 sm:py-28 bg-[#FBF8F1] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-50">
        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-leaf/15 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-terracotta/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: copy + benefits */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
              <span className="h-px w-8 bg-terracotta" />
              Money, made simple
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-bark tracking-tight">
              Fair, transparent,{" "}
              <span className="text-moss">100% to the climber</span>.
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-stone">
              Cash is how Kerala&apos;s harvests have always been settled — PARI
              keeps it that way, but removes the chaos around it. The price is
              fixed before the climb starts, the cash goes directly from owner
              to climber with nothing deducted along the way, and a
              6-character completion code makes sure no order is closed before
              the work is done and the payment is settled.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-5">
              {BENEFITS.map((b, i) => (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex gap-3.5"
                >
                  <span className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-moss/10 text-moss">
                    <b.icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <div>
                    <h3 className="font-semibold text-bark leading-snug">
                      {b.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-stone">
                      {b.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: order completion card mockup */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-moss/10 blur-2xl rounded-3xl" />

              <div className="relative rounded-3xl bg-bark text-cream p-6 sm:p-7 shadow-2xl overflow-hidden">
                {/* Decorative leaf */}
                <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-leaf/20 blur-2xl" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-cream/60">
                        Order Summary
                      </div>
                      <div className="font-display text-2xl font-semibold mt-1">
                        Coconut Plucking
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] px-2 py-1 rounded-full bg-leaf/15 text-leaf">
                      <Check className="h-3 w-3" /> Completed
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-xl bg-cream/5 p-3">
                      <div className="text-[10px] text-cream/60">
                        Trees
                      </div>
                      <div className="font-medium">12 trees</div>
                    </div>
                    <div className="rounded-xl bg-cream/5 p-3">
                      <div className="text-[10px] text-cream/60">
                        Rate
                      </div>
                      <div className="font-medium">₹70 per tree</div>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3 text-sm">
                    <Row label="Order total" value="₹ 840.00" />
                    <Row
                      label="PARI commission"
                      value="₹ 0.00"
                      highlight="muted"
                    />
                    <Row
                      label="Climber receives (cash)"
                      value="₹ 840.00"
                      highlight="leaf"
                    />
                    <div className="border-t border-cream/10 pt-3 flex items-center justify-between">
                      <span className="text-cream/70">Completion code</span>
                      <span className="font-mono text-base font-bold text-leaf tracking-widest">
                        A4F7K2
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 rounded-xl bg-leaf/10 border border-leaf/20 px-3 py-2.5 flex items-center gap-2 text-[11px] text-leaf">
                    <HeartHandshake className="h-3.5 w-3.5 flex-shrink-0" />
                    100% cash to the climber · PARI takes no commission
                  </div>

                  <div className="mt-3 flex items-center gap-2 text-[11px] text-cream/60">
                    <KeyRound className="h-3.5 w-3.5 text-leaf" />
                    Code shared only after work & payment settled
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-stone">
                <span>Every order closes the same way.</span>
                <ArrowRight className="h-4 w-4 text-moss" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: "leaf" | "terracotta" | "muted";
}) {
  const color =
    highlight === "leaf"
      ? "text-leaf"
      : highlight === "terracotta"
      ? "text-terracotta"
      : highlight === "muted"
      ? "text-cream/40 line-through"
      : "text-cream";
  return (
    <div className="flex items-center justify-between">
      <span className="text-cream/70">{label}</span>
      <span className={`font-semibold ${color}`}>{value}</span>
    </div>
  );
}
