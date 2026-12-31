"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import {
  CalendarCheck,
  Truck,
  User,
  MapPin,
  Bell,
  CheckCircle2,
  HandCoins,
  KeyRound,
} from "lucide-react";

const CUSTOMER_STEPS = [
  {
    icon: User,
    step: "01",
    title: "Create your account",
    desc: "Sign in with email OTP or Google Sign-In. Add your address and save it as Home, Work, or Other.",
  },
  {
    icon: CalendarCheck,
    step: "02",
    title: "Book your harvest",
    desc: "Pick Coconut, Arecanut, or Pepper Plucking (or Coconut Takeaway), enter the tree count, and choose a preferred date.",
  },
  {
    icon: MapPin,
    step: "03",
    title: "Get matched nearby",
    desc: "Your order is matched with approved climbers within 8.5 km. Orders are accepted first-come, first-served — you get a push update.",
  },
  {
    icon: Truck,
    step: "04",
    title: "Climber completes the job",
    desc: "The climber harvests your trees. Contact details and a Google Maps link are shared so everyone finds the property.",
  },
  {
    icon: HandCoins,
    step: "05",
    title: "Pay cash & share your code",
    desc: "Pay 100% of the amount in cash directly to the climber, then share your 6-character completion code to close the order.",
  },
];

const WORKER_STEPS = [
  {
    icon: User,
    step: "01",
    title: "Apply with your ID",
    desc: "Submit a government ID (Driving License, Voter ID, or PAN Card), a photo, your experience and daily climbing capacity.",
  },
  {
    icon: Bell,
    step: "02",
    title: "Get admin-approved",
    desc: "The PARI team reviews your ID and background verification. Once approved, you can start accepting orders — you get a push notification.",
  },
  {
    icon: MapPin,
    step: "03",
    title: "See nearby orders",
    desc: "Orders within your preferred service area come to you. Accept on a first-come, first-served basis — no cold-calling.",
  },
  {
    icon: CheckCircle2,
    step: "04",
    title: "Climb & collect cash",
    desc: "Harvest the trees, and collect 100% of the payment in cash directly from the customer on satisfactory completion.",
  },
  {
    icon: KeyRound,
    step: "05",
    title: "Enter the completion code",
    desc: "Ask the customer for their 6-character completion code after payment is settled, and enter it to close the order. Never mark an order complete without it.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-cream to-[#FBF8F1]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
            <span className="h-px w-8 bg-terracotta" />
            How it works
            <span className="h-px w-8 bg-terracotta" />
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-bark tracking-tight">
            Five steps, end-to-end.
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-stone">
            Whether you own the trees or climb them, PARI&apos;s flow is built
            to be invisible — so you can spend your day on the harvest, not on
            phone calls and cash counting.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-10 sm:mt-12">
          <Tabs defaultValue="customer" className="w-full">
            <div className="flex justify-center">
              <TabsList className="bg-cream-soft border border-[#D9CFB8] rounded-full p-1.5 h-auto">
                <TabsTrigger
                  value="customer"
                  className="data-[state=active]:bg-moss data-[state=active]:text-cream data-[state=active]:shadow-sm rounded-full px-5 sm:px-7 py-2.5 text-sm font-medium text-stone data-[state=active]:font-semibold transition-all"
                >
                  I own the trees
                </TabsTrigger>
                <TabsTrigger
                  value="worker"
                  className="data-[state=active]:bg-moss data-[state=active]:text-cream data-[state=active]:shadow-sm rounded-full px-5 sm:px-7 py-2.5 text-sm font-medium text-stone data-[state=active]:font-semibold transition-all"
                >
                  I am a worker
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="customer" className="mt-10 sm:mt-12">
              <StepsGrid steps={CUSTOMER_STEPS} accent="terracotta" />
            </TabsContent>
            <TabsContent value="worker" className="mt-10 sm:mt-12" id="for-workers">
              <StepsGrid steps={WORKER_STEPS} accent="leaf" />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}

function StepsGrid({
  steps,
  accent,
}: {
  steps: typeof CUSTOMER_STEPS;
  accent: "terracotta" | "leaf";
}) {
  const accentBg = accent === "terracotta" ? "bg-terracotta/10" : "bg-leaf/10";
  const accentText = accent === "terracotta" ? "text-terracotta" : "text-leaf";
  const accentLine = accent === "terracotta" ? "bg-terracotta/30" : "bg-leaf/30";

  return (
    <div className="relative">
      {/* Connecting line on desktop */}
      <div
        className={`hidden lg:block absolute top-12 left-0 right-0 h-0.5 ${accentLine} mx-[12%]`}
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 relative">
        <AnimatePresence>
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative"
            >
              <div className="relative z-10 flex flex-col items-center text-center sm:items-start sm:text-left">
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${accentBg} ${accentText} mb-4 ring-4 ring-cream`}
                >
                  <step.icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <div
                  className={`text-xs font-mono font-semibold ${accentText} mb-1`}
                >
                  STEP {step.step}
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-bark leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
