"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Leaf,
  Palmtree,
  TreePalm,
  ShieldCheck,
  HandCoins,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-20 sm:pb-28 lg:pb-32 paper-texture"
    >
      {/* Decorative botanical background — drawn with SVG, no AI imagery */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* Top warm wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FBF8F1] via-[#F4EFE3] to-[#F4EFE3]" />
        {/* Sun-ish warm radial */}
        <div className="absolute -top-32 -right-24 h-[420px] w-[420px] rounded-full bg-[#E8DCC2] blur-3xl opacity-70" />
        <div className="absolute top-1/3 -left-32 h-[360px] w-[360px] rounded-full bg-[#5C7C4A]/15 blur-3xl" />
        {/* Hand-drawn leaf silhouettes */}
        <LeafSilhouette
          className="absolute top-16 right-[6%] hidden md:block animate-sway opacity-50"
          style={{ width: 120, height: 120 }}
        />
        <LeafSilhouette
          className="absolute bottom-24 left-[3%] hidden lg:block animate-sway opacity-40"
          style={{ width: 90, height: 90, transform: "rotate(140deg)" }}
        />
        <PalmFrond
          className="absolute -bottom-20 -right-20 opacity-30 animate-sway"
          style={{ width: 280, height: 280 }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#D9CFB8] bg-cream-soft/80 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-bark/80 backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terracotta opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-terracotta" />
              </span>
              Launching soon in Kerala · ₹70 per tree · 100% cash to the climber
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold leading-[1.04] tracking-tight text-bark"
            >
              The harvest,{" "}
              <span className="relative inline-block">
                <span className="brush-underline text-moss">delivered</span>
              </span>{" "}
              to your palms.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-5 mx-auto lg:mx-0 max-w-xl text-base sm:text-lg leading-relaxed text-stone"
            >
              PARI is a harvest platform connecting Kerala&apos;s tree owners
              with verified local climbers for coconut, arecanut and pepper
              plucking — plus coconut takeaway. Book your trees, get matched
              with climbers nearby, and pay cash directly to the climber on
              completion. PARI takes no commission — ever.
            </motion.p>

            {/* Dual CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-7 flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start"
            >
              <Link href="/#how-it-works" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-moss hover:bg-moss/90 text-cream rounded-full h-12 px-6 shadow-md transition-transform hover:scale-[1.02]"
                >
                  How it works
                </Button>
              </Link>
              <Link href="/#download" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto bg-cream-soft border-[#D9CFB8] hover:bg-cream-soft/80 text-bark hover:text-moss rounded-full h-12 px-6"
                >
                  Get launch updates
                </Button>
              </Link>
            </motion.div>

            {/* Mini trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-sm text-stone"
            >
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-moss" />
                <span>ID-verified climbers</span>
              </div>
              <div className="flex items-center gap-1.5">
                <HandCoins className="h-4 w-4 text-moss" />
                <span>100% cash to the climber</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-terracotta" />
                <span>Matched within 8.5 km</span>
              </div>
            </motion.div>
          </div>

          {/* Right: app preview mockup */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end"
          >
            <PhoneMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Phone mockup (pure CSS / SVG — no AI imagery) ---------- */
function PhoneMockup() {
  return (
    <div className="relative">
      {/* Glow */}
      <div className="absolute -inset-6 bg-[#5C7C4A]/15 blur-3xl rounded-[3rem]" />

      {/* Phone frame */}
      <div className="relative w-[280px] sm:w-[320px] h-[580px] sm:h-[660px] rounded-[2.6rem] bg-[#1B1A14] p-2.5 shadow-[0_30px_60px_-20px_rgba(43,33,24,0.4)] border border-[#3A3829]">
        {/* Notch */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 h-6 w-32 rounded-full bg-[#1B1A14] z-30" />

        {/* Screen */}
        <div className="relative h-full w-full rounded-[2.1rem] bg-cream overflow-hidden">
          {/* App header */}
          <div className="px-5 pt-10 pb-4 bg-moss text-cream">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Leaf className="h-5 w-5" />
                <span className="font-display text-lg font-semibold">PARI</span>
              </div>
              <div className="text-right">
                <div className="text-[10px] uppercase tracking-wider opacity-70">
                  My orders
                </div>
                <div className="text-sm font-semibold">2 active</div>
              </div>
            </div>
            <div className="mt-3 text-[11px] opacity-80">
              Book plucking in a few taps — pay cash on completion
            </div>
          </div>

          {/* Service cards */}
          <div className="p-4 space-y-3">
            <div className="rounded-2xl bg-cream-soft border border-[#E8DCC2] p-3.5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="h-9 w-9 rounded-xl bg-moss/10 flex items-center justify-center">
                    <Palmtree className="h-5 w-5 text-moss" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-bark">
                      Coconut Plucking
                    </div>
                    <div className="text-[10px] text-stone">
                      12 trees · Today 3:00 PM
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-leaf/15 text-leaf">
                  In progress
                </span>
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-[#E8DCC2] overflow-hidden">
                <div className="h-full w-2/3 bg-moss" />
              </div>
              <div className="mt-2 flex items-center justify-between text-[10px]">
                <span className="text-stone">Cash on Service</span>
                <span className="text-moss font-semibold">₹ 840 · 12 trees</span>
              </div>
            </div>

            <div className="rounded-2xl bg-cream-soft border border-[#E8DCC2] p-3.5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="h-9 w-9 rounded-xl bg-terracotta/10 flex items-center justify-center">
                    <TreePalm className="h-5 w-5 text-terracotta" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-bark">
                      Arecanut Plucking
                    </div>
                    <div className="text-[10px] text-stone">
                      40 palms · Tomorrow 8 AM
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-olive/15 text-olive">
                  Scheduled
                </span>
              </div>
            </div>

            {/* Bottom mini facts */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="rounded-xl bg-cream-soft border border-[#E8DCC2] p-2.5">
                <div className="text-[10px] text-stone">Flat rate</div>
                <div className="text-sm font-bold text-bark">₹ 70 / tree</div>
                <div className="text-[9px] text-leaf">1–60 trees per booking</div>
              </div>
              <div className="rounded-xl bg-cream-soft border border-[#E8DCC2] p-2.5">
                <div className="text-[10px] text-stone">You pay</div>
                <div className="text-sm font-bold text-bark">Cash on Service</div>
                <div className="text-[9px] text-terracotta">100% to the climber</div>
              </div>
            </div>
          </div>

          {/* Bottom nav */}
          <div className="absolute bottom-0 inset-x-0 bg-cream-soft border-t border-[#E8DCC2] px-6 py-3 flex items-center justify-around">
            <Leaf className="h-5 w-5 text-moss" />
            <div className="h-10 w-10 -mt-6 rounded-full bg-moss flex items-center justify-center shadow-md">
              <span className="text-cream text-xl leading-none">+</span>
            </div>
            <Palmtree className="h-5 w-5 text-stone" />
          </div>
        </div>
      </div>

      {/* Floating chip — verified climber */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-6 sm:-left-10 top-24 bg-cream-soft rounded-2xl border border-[#D9CFB8] shadow-lg p-3 pr-4 flex items-center gap-2.5"
      >
        <span className="h-9 w-9 rounded-full bg-leaf/15 flex items-center justify-center">
          <ShieldCheck className="h-5 w-5 text-leaf" />
        </span>
        <div className="leading-tight">
          <div className="text-[11px] text-stone">Verified climber</div>
          <div className="text-xs font-semibold text-bark">Govt ID checked · admin-approved</div>
        </div>
      </motion.div>

      {/* Floating chip — cash on service */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute -right-4 sm:-right-8 bottom-20 bg-cream-soft rounded-2xl border border-[#D9CFB8] shadow-lg p-3 pr-4 flex items-center gap-2.5"
      >
        <span className="h-9 w-9 rounded-full bg-terracotta/15 flex items-center justify-center">
          <HandCoins className="h-5 w-5 text-terracotta" />
        </span>
        <div className="leading-tight">
          <div className="text-[11px] text-stone">Cash on Service</div>
          <div className="text-xs font-semibold text-bark">100% cash · no commission</div>
        </div>
      </motion.div>
    </div>
  );
}

/* Hand-drawn leaf silhouette — pure SVG, no raster images */
function LeafSilhouette({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M50 8 C 70 18 88 38 88 60 C 88 78 70 92 50 92 C 30 92 12 78 12 60 C 12 38 30 18 50 8 Z"
        fill="#5C7C4A"
        opacity="0.55"
      />
      <path
        d="M50 12 L 50 88"
        stroke="#2F4A2E"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M50 30 Q 70 36 78 52 M50 30 Q 30 36 22 52 M50 50 Q 75 56 80 70 M50 50 Q 25 56 20 70"
        stroke="#2F4A2E"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
        fill="none"
      />
    </svg>
  );
}

function PalmFrond({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="#5C7C4A" strokeWidth="3" strokeLinecap="round" fill="#5C7C4A" fillOpacity="0.3">
        <path d="M100 200 L 100 100" stroke="#2F4A2E" strokeWidth="4" />
        <path d="M100 110 Q 50 80 20 30 Q 60 50 100 100" />
        <path d="M100 110 Q 150 80 180 30 Q 140 50 100 100" />
        <path d="M100 130 Q 40 110 10 70 Q 55 90 100 120" />
        <path d="M100 130 Q 160 110 190 70 Q 145 90 100 120" />
        <path d="M100 150 Q 50 140 25 110 Q 60 125 100 140" />
        <path d="M100 150 Q 150 140 175 110 Q 140 125 100 140" />
      </g>
    </svg>
  );
}
