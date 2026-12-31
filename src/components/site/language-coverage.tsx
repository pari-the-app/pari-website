"use client";

import { motion } from "framer-motion";
import { Languages, MapPin, Check } from "lucide-react";

const LANGUAGES = [
  { code: "EN", label: "English", native: "English" },
  { code: "ML", label: "Malayalam", native: "മലയാളം" },
];

export function LanguageCoverage() {
  return (
    <section className="relative py-20 sm:py-28 bg-cream paper-texture">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: copy */}
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
              <span className="h-px w-8 bg-terracotta" />
              Local, by design
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-bark tracking-tight">
              Launching in Kerala.{" "}
              <span className="text-moss">Speaks your tongue.</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-stone">
              PARI is launching across Kerala — coconut country first, where
              the trees, the climbers, and the harvest calendar live. The app
              ships in English and Malayalam, so tree owners and climbers on
              both sides of the job use the language they&apos;re comfortable
              with. Built for the soil, not for the metro.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 max-w-xs">
              {LANGUAGES.map((lang) => (
                <div
                  key={lang.code}
                  className="rounded-xl border border-[#D9CFB8] bg-cream-soft p-3.5"
                >
                  <div className="flex items-center gap-2">
                    <Languages className="h-4 w-4 text-moss" />
                    <span className="text-xs font-mono text-stone">
                      {lang.code}
                    </span>
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-bark">
                    {lang.label}
                  </div>
                  <div className="text-sm text-stone">{lang.native}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-2 text-sm text-stone">
              <Check className="h-4 w-4 text-moss" />
              Use the app in English or Malayalam — on either side of the job.
            </div>
          </div>

          {/* Right: launch map (SVG) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -inset-6 bg-leaf/15 blur-3xl rounded-full" />
            <div className="relative rounded-3xl border border-[#D9CFB8] bg-cream-soft p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider text-stone">
                    Launch region
                  </div>
                  <div className="font-display text-xl font-semibold text-bark mt-1">
                    Kerala, India
                  </div>
                </div>
                <MapPin className="h-6 w-6 text-terracotta" />
              </div>

              {/* Stylised South India map */}
              <div className="mt-5 relative aspect-[5/6] w-full">
                <svg
                  viewBox="0 0 400 480"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full"
                >
                  {/* South India silhouette — stylised */}
                  <path
                    d="M 200 40
                       L 240 60
                       L 270 100
                       L 290 140
                       L 300 180
                       L 310 220
                       L 280 260
                       L 250 290
                       L 230 330
                       L 200 360
                       L 170 330
                       L 150 290
                       L 120 260
                       L 90 220
                       L 100 180
                       L 110 140
                       L 130 100
                       L 160 60
                       Z"
                    fill="#5C7C4A"
                    fillOpacity="0.10"
                    stroke="#2F4A2E"
                    strokeWidth="2"
                    strokeOpacity="0.4"
                  />

                  {/* Kerala highlighted region (south-west coast) */}
                  <path
                    d="M 130 200
                       L 150 220
                       L 160 260
                       L 170 300
                       L 180 340
                       L 160 350
                       L 140 320
                       L 130 280
                       L 120 240
                       Z"
                    fill="#2F4A2E"
                    fillOpacity="0.35"
                    stroke="#2F4A2E"
                    strokeWidth="2.5"
                  />

                  {/* Launch pin — Kerala (animated, terracotta) */}
                  <g key="Kerala">
                    <circle
                      cx="155"
                      cy="270"
                      r="7"
                      fill="#C66E3D"
                      stroke="#FBF8F1"
                      strokeWidth="2.5"
                    />
                    <circle cx="155" cy="270" r="7" fill="#C66E3D">
                      <animate
                        attributeName="r"
                        values="7;14;7"
                        dur="2.5s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0.7;0;0.7"
                        dur="2.5s"
                        repeatCount="indefinite"
                      />
                    </circle>
                    <text
                      x="105"
                      y="275"
                      fontSize="13"
                      fontFamily="Inter, sans-serif"
                      fontWeight="700"
                      fill="#2B2118"
                    >
                      Kerala
                    </text>
                    <text
                      x="105"
                      y="290"
                      fontSize="9"
                      fontFamily="Inter, sans-serif"
                      fontWeight="600"
                      fill="#2F4A2E"
                    >
                      LAUNCHING
                    </text>
                  </g>
                </svg>
              </div>

              {/* Launch region card */}
              <div className="mt-4 space-y-2.5">
                <div className="flex items-center justify-between rounded-xl border border-moss/30 bg-moss/5 px-3.5 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-moss text-cream">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-bark">
                        Kerala
                      </div>
                      <div className="text-[11px] text-stone">
                        First launch region · Kannur HQ
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-moss text-cream">
                    Soon
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
