"use client";

import { motion } from "framer-motion";
import { Check, Leaf, Palmtree, TreePalm, Sprout, Truck } from "lucide-react";

const PLANS = [
  {
    name: "Coconut Plucking",
    tagline: "By the tree",
    icon: Palmtree,
    base: "₹ 70",
    unit: "/ tree",
    accent: "moss",
    features: [
      "Flat rate — the price you see is the price you pay",
      "1 to 60 trees per booking",
      "Cash on Service — pay the climber directly on completion",
      "Matched with approved climbers within 8.5 km",
      "6-character completion code settles the order",
    ],
    note: "60+ trees? Request a Bulk Order instead — handled with admin review.",
  },
  {
    name: "Arecanut Plucking",
    tagline: "By the palm",
    icon: TreePalm,
    base: "₹ 70",
    unit: "/ tree",
    accent: "terracotta",
    features: [
      "Same flat per-tree rate as coconut plucking",
      "Choose your palm count and preferred date",
      "Cash on Service — 100% to the climber",
      "Admin-verified, ID-checked climbers",
      "Push updates from acceptance to completion",
    ],
    note: "Large holdings of 60+ trees go through Bulk Orders with admin review.",
  },
  {
    name: "Pepper Plucking",
    tagline: "By the vine",
    icon: Sprout,
    base: "₹ 70",
    unit: "/ vine",
    accent: "leaf",
    features: [
      "Flat rate for pepper harvests, booked by vine count",
      "Cash on Service — pay the climber directly",
      "Matched with climbers near your property",
      "Completion code closes the order safely",
      "English & Malayalam in-app",
    ],
    note: "Pepper vines, coconut and arecanut trees can be booked in separate orders.",
  },
];

const ACCENT: Record<string, { ring: string; bg: string; text: string; btn: string }> = {
  moss: {
    ring: "border-terracotta/40 ring-2 ring-terracotta/20",
    bg: "bg-moss/10",
    text: "text-moss",
    btn: "bg-moss hover:bg-moss/90 text-cream",
  },
  terracotta: {
    ring: "border-[#D9CFB8]",
    bg: "bg-terracotta/10",
    text: "text-terracotta",
    btn: "bg-terracotta hover:bg-terracotta/90 text-cream",
  },
  leaf: {
    ring: "border-[#D9CFB8]",
    bg: "bg-leaf/10",
    text: "text-leaf",
    btn: "bg-leaf hover:bg-leaf/90 text-cream",
  },
};

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-20 sm:py-28 bg-[#FBF8F1]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
            <span className="h-px w-8 bg-terracotta" />
            Pricing, transparent
            <span className="h-px w-8 bg-terracotta" />
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-bark tracking-tight">
            One flat rate. <span className="text-moss">100% to the climber.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-stone">
            Tree-plucking services are priced at ₹70 per tree — book 1 to 60
            trees at a time. Payment is Cash on Service: you pay 100% of the
            order amount directly to the climber in cash upon satisfactory
            completion. PARI takes no commission, and no rupee is routed
            through anyone in between.
          </p>
        </div>

        {/* Plans grid */}
        <div className="mt-12 grid lg:grid-cols-3 gap-6 lg:gap-8">
          {PLANS.map((plan, i) => {
            const a = ACCENT[plan.accent];
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className={`relative rounded-3xl border ${a.ring} bg-cream-soft p-6 sm:p-8 ${
                  i === 0 ? "lg:-mt-4 lg:mb-4 shadow-xl" : ""
                }`}
              >
                {i === 0 && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-terracotta text-cream text-[11px] font-semibold px-3 py-1 shadow-md">
                      <Leaf className="h-3 w-3" /> Flat rate
                    </span>
                  </div>
                )}
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${a.bg} ${a.text} mb-4`}
                >
                  <plan.icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <div className="text-xs uppercase tracking-wider text-stone">
                  {plan.tagline}
                </div>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-bark">
                  {plan.name}
                </h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-display text-3xl sm:text-4xl font-semibold text-bark">
                    {plan.base}
                  </span>
                  <span className="text-sm text-stone">{plan.unit}</span>
                </div>
                <ul className="mt-5 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm text-bark/80">
                      <Check className={`h-4 w-4 flex-shrink-0 mt-0.5 ${a.text}`} />
                      <span className="leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-5 border-t border-[#E8DCC2] text-xs text-stone">
                  {plan.note}
                </div>
                <a
                  href="#download"
                  className={`mt-5 inline-flex w-full items-center justify-center rounded-full h-11 text-sm font-semibold transition-colors ${a.btn}`}
                >
                  Book at launch
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Takeaway + bulk banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 grid md:grid-cols-2 gap-4"
        >
          <div className="rounded-2xl border border-[#D9CFB8] bg-cream-soft px-5 py-4 sm:px-6 sm:py-5 flex items-center gap-4">
            <div className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-terracotta/10 text-terracotta">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-base sm:text-lg font-semibold text-bark">
                Coconut Takeaway
              </div>
              <div className="text-sm text-stone mt-0.5">
                Need the coconuts taken away, not just plucked? Coconut Takeaway
                requests are handled with admin review and separate
                coordination.
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-[#D9CFB8] bg-cream-soft px-5 py-4 sm:px-6 sm:py-5 flex items-center gap-4">
            <div className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-olive/15 text-olive">
              <Leaf className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-base sm:text-lg font-semibold text-bark">
                Bulk Orders (60+ trees)
              </div>
              <div className="text-sm text-stone mt-0.5">
                Plantations and co-ops with 60+ trees get dedicated handling
                through Bulk Orders — subject to admin review and availability.
              </div>
            </div>
          </div>
        </motion.div>

        {/* 100% cash to climber banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-6 rounded-2xl border border-moss/30 bg-moss/5 px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row items-center gap-3 sm:gap-5 text-center sm:text-left"
        >
          <div className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-moss text-cream">
            <Leaf className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="font-display text-base sm:text-lg font-semibold text-bark">
              100% of the cash payment goes to the climber.
            </div>
            <div className="text-sm text-stone mt-0.5">
              PARI takes no commission. All bookings are Cash on Service — you
              pay the climber directly in cash upon satisfactory completion, and
              share your 6-character completion code only after payment is
              settled.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
