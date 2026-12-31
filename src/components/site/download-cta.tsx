"use client";

import { motion } from "framer-motion";
import { Apple, Play, Leaf, Mail, Phone, Rocket } from "lucide-react";
import { CONTACT } from "@/lib/site";

export function DownloadCTA() {
  return (
    <section
      id="download"
      className="relative py-20 sm:py-28 bg-moss text-cream overflow-hidden"
    >
      {/* Decorative leaves */}
      <div className="pointer-events-none absolute inset-0 opacity-25">
        <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-leaf/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-olive/40 blur-3xl" />
        <div className="absolute top-1/2 left-1/3 h-48 w-48 rounded-full bg-terracotta/30 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/10 px-3.5 py-1.5 text-xs sm:text-sm font-medium backdrop-blur">
                <Rocket className="h-3.5 w-3.5" />
                New app · Launching soon in Kerala
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight"
            >
              Your next harvest is{" "}
              <span className="brush-underline">an app away</span>.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-5 mx-auto lg:mx-0 max-w-xl text-base sm:text-lg leading-relaxed text-cream/85"
            >
              PARI is launching soon on iOS and Android. Book coconut,
              arecanut, or pepper plucking — or a coconut takeaway — get
              matched with verified climbers near you, and pay cash directly
              to the climber on completion. Available in English and
              Malayalam. PARI takes no commission, ever.
            </motion.p>

            {/* Store buttons (launching soon) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-7 flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start"
            >
              <div className="relative group inline-flex items-center gap-3 rounded-2xl bg-bark px-5 py-3 w-full sm:w-auto opacity-90 cursor-default">
                <Apple className="h-7 w-7" />
                <div className="text-left leading-tight">
                  <div className="text-[10px] uppercase tracking-wide text-cream/70">
                    Launching on the
                  </div>
                  <div className="text-base font-semibold">App Store</div>
                </div>
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-leaf text-bark text-[10px] font-bold px-2.5 py-0.5 shadow">
                  SOON
                </span>
              </div>
              <div className="relative group inline-flex items-center gap-3 rounded-2xl bg-bark px-5 py-3 w-full sm:w-auto opacity-90 cursor-default">
                <Play className="h-6 w-6 fill-cream" />
                <div className="text-left leading-tight">
                  <div className="text-[10px] uppercase tracking-wide text-cream/70">
                    Launching on
                  </div>
                  <div className="text-base font-semibold">Google Play</div>
                </div>
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-leaf text-bark text-[10px] font-bold px-2.5 py-0.5 shadow">
                  SOON
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-cream/70"
            >
              <span>₹70 per tree · Cash on Service</span>
              <span>·</span>
              <span>1–60 trees per booking</span>
              <span>·</span>
              <span>English & Malayalam</span>
            </motion.div>
          </div>

          {/* Right: launch updates contact card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-cream/10 blur-2xl rounded-3xl" />
              <div className="relative rounded-3xl bg-cream text-bark p-6 sm:p-8 shadow-2xl w-full max-w-md">
                <div className="flex items-center gap-2 mb-4">
                  <Leaf className="h-5 w-5 text-moss" />
                  <span className="font-display text-lg font-semibold">
                    Get launch updates
                  </span>
                </div>

                <p className="text-sm text-stone leading-relaxed">
                  Be among the first to know when PARI goes live on the App
                  Store and Google Play. Reach out on email or WhatsApp and
                  we&apos;ll keep you posted.
                </p>

                <div className="mt-5 space-y-2.5">
                  <a
                    href={`mailto:${CONTACT.email}?subject=PARI%20launch%20updates`}
                    className="flex items-center gap-3 rounded-xl border border-[#D9CFB8] bg-cream-soft px-4 py-3 hover:border-moss/40 transition-colors"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-moss/10 text-moss">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="leading-tight">
                      <div className="text-[10px] uppercase tracking-wider text-stone">
                        Email
                      </div>
                      <div className="text-sm font-semibold text-bark">
                        {CONTACT.email}
                      </div>
                    </div>
                  </a>
                  <a
                    href={CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-[#D9CFB8] bg-cream-soft px-4 py-3 hover:border-moss/40 transition-colors"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-leaf/15 text-leaf">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="leading-tight">
                      <div className="text-[10px] uppercase tracking-wider text-stone">
                        Helpline / WhatsApp
                      </div>
                      <div className="text-sm font-semibold text-bark">
                        {CONTACT.helpline}
                      </div>
                    </div>
                  </a>
                </div>

                <p className="mt-4 text-xs text-stone leading-relaxed text-center">
                  Operated by {CONTACT.operator}, {CONTACT.city}.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
