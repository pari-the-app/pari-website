"use client";

import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Leaf,
  HandCoins,
  CalendarClock,
  MapPin,
  Bell,
  TreePalm,
  Sprout,
  Truck,
  CheckCircle2,
  Phone,
} from "lucide-react";

const SCREENS = [
  {
    title: "Customer home",
    desc: "Your active orders, service status, and one tap to a new booking.",
    accent: "moss",
    Icon: Leaf,
    elements: <CustomerHomeScreen />,
  },
  {
    title: "Booking flow",
    desc: "Pick a service, tree count and preferred date — the order goes to climbers near you.",
    accent: "terracotta",
    Icon: CalendarClock,
    elements: <BookingScreen />,
  },
  {
    title: "Order status",
    desc: "Follow the order from placed to completed — and get push updates at every step.",
    accent: "leaf",
    Icon: MapPin,
    elements: <OrderStatusScreen />,
  },
  {
    title: "Worker dashboard",
    desc: "Nearby orders with tree count and distance — accept on a first-come, first-served basis.",
    accent: "olive",
    Icon: TreePalm,
    elements: <WorkerDashboardScreen />,
  },
  {
    title: "Completion code",
    desc: "Your 6-character code closes the order — only after work is done and payment is settled.",
    accent: "clay",
    Icon: Bell,
    elements: <CompletionCodeScreen />,
  },
];

const ACCENT_TEXT: Record<string, string> = {
  moss: "text-moss",
  leaf: "text-leaf",
  olive: "text-olive",
  terracotta: "text-terracotta",
  clay: "text-clay",
};
const ACCENT_BG: Record<string, string> = {
  moss: "bg-moss/10",
  leaf: "bg-leaf/10",
  olive: "bg-olive/15",
  terracotta: "bg-terracotta/10",
  clay: "bg-clay/10",
};

export function AppPreview() {
  return (
    <section
      id="app-preview"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#FBF8F1] to-cream overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
            <span className="h-px w-8 bg-terracotta" />
            Inside the app
            <span className="h-px w-8 bg-terracotta" />
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-bark tracking-tight">
            Five screens.{" "}
            <span className="text-moss">One harvest, end-to-end.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-stone">
            A walk-through of the PARI flow — from placing the order on the
            customer home screen to the 6-character completion code that closes
            it. Swipe through to see every key screen.
          </p>
        </div>

        {/* Carousel */}
        <div className="mt-12 sm:mt-14">
          <Carousel
            opts={{ align: "center", loop: false }}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent className="-ml-4 sm:-ml-6">
              {SCREENS.map((screen, i) => (
                <CarouselItem
                  key={i}
                  className="pl-4 sm:pl-6 basis-full md:basis-1/2 lg:basis-1/3"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                    className="flex flex-col items-center"
                  >
                    <PhoneFrame>
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 h-1.5 w-12 rounded-full bg-bark/30 z-20" />
                      {screen.elements}
                    </PhoneFrame>
                    <div className="mt-5 text-center max-w-[260px]">
                      <div
                        className={`inline-flex items-center gap-1.5 ${ACCENT_TEXT[screen.accent]} text-[11px] font-semibold uppercase tracking-wider mb-2`}
                      >
                        <span
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-lg ${ACCENT_BG[screen.accent]}`}
                        >
                          <screen.Icon className="h-3.5 w-3.5" />
                        </span>
                        {screen.title}
                      </div>
                      <p className="text-sm leading-relaxed text-stone">
                        {screen.desc}
                      </p>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-4 bg-cream-soft border-[#D9CFB8] text-bark hover:bg-cream-soft" />
            <CarouselNext className="hidden md:flex -right-4 bg-cream-soft border-[#D9CFB8] text-bark hover:bg-cream-soft" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}

/* Reusable phone frame wrapper */
function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-[220px] h-[460px] rounded-[2rem] bg-bark p-2 shadow-xl">
      <div className="relative h-full w-full rounded-[1.6rem] bg-cream overflow-hidden">
        {children}
      </div>
    </div>
  );
}

/* ----- Individual screens ----- */

function CustomerHomeScreen() {
  return (
    <div className="h-full flex flex-col">
      <div className="px-3.5 pt-7 pb-3 bg-moss text-cream">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Leaf className="h-3.5 w-3.5" />
            <span className="font-display text-sm font-semibold">PARI</span>
          </div>
          <div className="text-right">
            <div className="text-[7px] uppercase tracking-wider opacity-70">
              My orders
            </div>
            <div className="text-[10px] font-semibold">2 active</div>
          </div>
        </div>
        <div className="mt-2 text-[8px] opacity-80">
          Book plucking in a few taps
        </div>
      </div>
      <div className="flex-1 p-2.5 space-y-2">
        <div className="rounded-lg bg-cream-soft border border-[#E8DCC2] p-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-6 w-6 rounded-md bg-moss/10 flex items-center justify-center">
                <Leaf className="h-3 w-3 text-moss" />
              </span>
              <div>
                <div className="text-[9px] font-semibold text-bark">
                  Coconut Plucking
                </div>
                <div className="text-[7px] text-stone">
                  12 trees · ₹840 · Tomorrow
                </div>
              </div>
            </div>
            <span className="text-[7px] px-1.5 py-0.5 rounded-full bg-leaf/15 text-leaf">
              Accepted
            </span>
          </div>
          <div className="mt-1.5 h-1 rounded-full bg-[#E8DCC2] overflow-hidden">
            <div className="h-full w-1/2 bg-moss" />
          </div>
        </div>
        <div className="rounded-lg bg-cream-soft border border-[#E8DCC2] p-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-6 w-6 rounded-md bg-terracotta/10 flex items-center justify-center">
                <TreePalm className="h-3 w-3 text-terracotta" />
              </span>
              <div>
                <div className="text-[9px] font-semibold text-bark">
                  Arecanut Plucking
                </div>
                <div className="text-[7px] text-stone">
                  40 palms · Pending
                </div>
              </div>
            </div>
            <span className="text-[7px] px-1.5 py-0.5 rounded-full bg-olive/15 text-olive">
              Pending
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <div className="rounded-lg bg-cream-soft border border-[#E8DCC2] p-1.5">
            <div className="text-[7px] text-stone">Flat rate</div>
            <div className="text-[10px] font-bold text-bark">₹70 / tree</div>
          </div>
          <div className="rounded-lg bg-cream-soft border border-[#E8DCC2] p-1.5">
            <div className="text-[7px] text-stone">You pay</div>
            <div className="text-[10px] font-bold text-bark">Cash on Service</div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 inset-x-0 bg-cream-soft border-t border-[#E8DCC2] px-5 py-2 flex items-center justify-around">
        <Leaf className="h-4 w-4 text-moss" />
        <div className="h-8 w-8 -mt-4 rounded-full bg-moss flex items-center justify-center">
          <span className="text-cream text-base leading-none">+</span>
        </div>
        <Bell className="h-4 w-4 text-stone" />
      </div>
    </div>
  );
}

function BookingScreen() {
  return (
    <div className="h-full flex flex-col">
      <div className="px-3.5 pt-7 pb-2.5 border-b border-[#E8DCC2]">
        <div className="text-[8px] uppercase tracking-wider text-stone">
          New booking
        </div>
        <div className="font-display text-sm font-semibold text-bark mt-0.5">
          Choose a service
        </div>
      </div>
      <div className="flex-1 p-3 space-y-2.5">
        <div>
          <div className="text-[8px] text-stone mb-1">Service</div>
          <div className="grid grid-cols-2 gap-1">
            <div className="rounded-md border-2 border-moss bg-moss/5 p-1.5 text-center">
              <Leaf className="h-3 w-3 text-moss mx-auto mb-0.5" />
              <div className="text-[7px] font-bold text-moss">Coconut</div>
            </div>
            <div className="rounded-md border border-[#D9CFB8] p-1.5 text-center">
              <TreePalm className="h-3 w-3 text-stone mx-auto mb-0.5" />
              <div className="text-[7px] font-semibold text-bark">Arecanut</div>
            </div>
            <div className="rounded-md border border-[#D9CFB8] p-1.5 text-center">
              <Sprout className="h-3 w-3 text-stone mx-auto mb-0.5" />
              <div className="text-[7px] font-semibold text-bark">Pepper</div>
            </div>
            <div className="rounded-md border border-[#D9CFB8] p-1.5 text-center">
              <Truck className="h-3 w-3 text-stone mx-auto mb-0.5" />
              <div className="text-[7px] font-semibold text-bark">Takeaway</div>
            </div>
          </div>
        </div>
        <div>
          <div className="text-[8px] text-stone mb-1">Number of trees (max 60)</div>
          <div className="rounded-lg border border-[#D9CFB8] p-2 flex items-center justify-between">
            <button className="h-5 w-5 rounded-md bg-cream-soft border border-[#D9CFB8] text-bark text-xs">
              −
            </button>
            <span className="font-display text-base font-semibold text-bark">
              12
            </span>
            <button className="h-5 w-5 rounded-md bg-moss text-cream text-xs">
              +
            </button>
          </div>
        </div>
        <div>
          <div className="text-[8px] text-stone mb-1">Preferred date</div>
          <div className="grid grid-cols-3 gap-1">
            <div className="rounded-md border border-[#D9CFB8] p-1.5 text-center">
              <div className="text-[7px] text-stone">Today</div>
              <div className="text-[9px] font-semibold text-bark">3 PM</div>
            </div>
            <div className="rounded-md border-2 border-moss bg-moss/5 p-1.5 text-center">
              <div className="text-[7px] text-moss">Tomorrow</div>
              <div className="text-[9px] font-bold text-moss">9 AM</div>
            </div>
            <div className="rounded-md border border-[#D9CFB8] p-1.5 text-center">
              <div className="text-[7px] text-stone">Tue</div>
              <div className="text-[9px] font-semibold text-bark">11 AM</div>
            </div>
          </div>
        </div>
        <div className="rounded-lg bg-moss/5 border border-moss/20 p-2">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3 w-3 text-moss" />
            <span className="text-[9px] font-semibold text-moss">
              Climbers matched nearby
            </span>
          </div>
          <div className="text-[8px] text-stone mt-0.5">
            Orders reach climbers within 8.5 km
          </div>
        </div>
        <div className="rounded-lg bg-cream-soft border border-[#E8DCC2] p-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-stone">Total (12 trees × ₹70)</span>
            <span className="font-display text-base font-bold text-bark">
              ₹ 840
            </span>
          </div>
          <div className="text-[7px] text-leaf mt-0.5 font-semibold">
            Cash on Service · 100% to the climber
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 inset-x-0 p-2.5 bg-cream-soft border-t border-[#E8DCC2]">
        <div className="rounded-full bg-moss text-cream text-center py-2 text-[10px] font-semibold">
          Place order
        </div>
      </div>
    </div>
  );
}

function OrderStatusScreen() {
  const steps = [
    { label: "Order placed", done: true },
    { label: "Accepted by climber", done: true },
    { label: "In progress", done: true },
    { label: "Completed & paid", done: false },
  ];
  return (
    <div className="h-full flex flex-col">
      <div className="px-3.5 pt-7 pb-2.5 border-b border-[#E8DCC2]">
        <div className="text-[8px] uppercase tracking-wider text-stone">
          Order status
        </div>
        <div className="font-display text-sm font-semibold text-bark mt-0.5">
          Coconut Plucking · 12 trees
        </div>
      </div>
      <div className="flex-1 p-3 space-y-2.5">
        {/* Status timeline */}
        <div className="rounded-lg bg-cream-soft border border-[#E8DCC2] p-2.5">
          <div className="space-y-2">
            {steps.map((s, i) => (
              <div key={i} className="flex items-center gap-2">
                <span
                  className={`h-4 w-4 rounded-full flex items-center justify-center ${
                    s.done ? "bg-moss text-cream" : "bg-[#E8DCC2]"
                  }`}
                >
                  {s.done && <CheckCircle2 className="h-2.5 w-2.5" />}
                </span>
                <span
                  className={`text-[8px] ${
                    s.done ? "font-semibold text-bark" : "text-stone"
                  }`}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        {/* Climber contact card — shared on acceptance */}
        <div className="rounded-lg bg-cream-soft border border-[#E8DCC2] p-2.5">
          <div className="text-[7px] uppercase tracking-wider text-stone mb-1">
            Your climber
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[9px] font-semibold text-bark">
                Rajesh K.
              </div>
              <div className="text-[7px] text-stone">
                Admin-approved · ID verified
              </div>
            </div>
            <button className="h-6 px-2 rounded-full bg-moss text-cream text-[8px] font-semibold flex items-center gap-1">
              <Phone className="h-2.5 w-2.5" /> Call
            </button>
          </div>
        </div>
        {/* Payment note */}
        <div className="rounded-lg bg-terracotta/5 border border-terracotta/20 p-2.5">
          <div className="flex items-center gap-1.5">
            <HandCoins className="h-3 w-3 text-terracotta" />
            <span className="text-[9px] font-semibold text-terracotta">
              Pay ₹840 in cash on completion
            </span>
          </div>
          <div className="text-[7px] text-stone mt-0.5">
            100% goes to the climber · no commission
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 inset-x-0 bg-cream-soft border-t border-[#E8DCC2] px-3 py-2.5 flex items-center justify-between">
        <span className="text-[8px] text-stone">Push updates at every step</span>
        <Bell className="h-3.5 w-3.5 text-moss" />
      </div>
    </div>
  );
}

function WorkerDashboardScreen() {
  return (
    <div className="h-full flex flex-col bg-cream">
      <div className="px-3.5 pt-7 pb-3 bg-leaf text-cream">
        <div className="text-[8px] uppercase tracking-wider opacity-80">
          Worker dashboard · Approved
        </div>
        <div className="font-display text-base font-semibold mt-0.5">
          Nearby orders
        </div>
        <div className="text-[8px] opacity-80 mt-0.5">
          First-come, first-served
        </div>
      </div>
      <div className="flex-1 p-2.5 space-y-2">
        {[
          { name: "Coconut Plucking", detail: "12 trees · 2.1 km", amount: "₹840" },
          { name: "Pepper Plucking", detail: "25 vines · 3.4 km", amount: "" },
        ].map((job, i) => (
          <div key={i} className="rounded-lg bg-cream-soft border border-[#E8DCC2] p-2">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[9px] font-semibold text-bark">{job.name}</div>
                <div className="text-[7px] text-stone">{job.detail}</div>
              </div>
              {job.amount ? (
                <span className="text-[9px] font-bold text-leaf">{job.amount} cash</span>
              ) : (
                <span className="text-[7px] px-1.5 py-0.5 rounded-full bg-moss text-cream font-semibold">
                  Accept
                </span>
              )}
            </div>
          </div>
        ))}
        <div className="text-[8px] font-semibold uppercase tracking-wider text-stone pt-1">
          Your earnings
        </div>
        <div className="rounded-lg bg-bark text-cream p-2.5">
          <div className="text-[8px] opacity-70">You receive in cash</div>
          <div className="font-display text-base font-bold">100% · ₹0 commission</div>
          <div className="mt-1.5 text-[7px] opacity-70">
            Collected directly from the customer on completion
          </div>
        </div>
      </div>
    </div>
  );
}

function CompletionCodeScreen() {
  return (
    <div className="h-full flex flex-col bg-cream-soft">
      <div className="px-3.5 pt-7 pb-2.5">
        <div className="text-[8px] uppercase tracking-wider text-stone">
          Coconut Plucking · 12 trees
        </div>
        <div className="font-display text-sm font-semibold text-bark mt-0.5">
          Confirm completion
        </div>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center px-3 -mt-4">
        <div className="h-12 w-12 rounded-full bg-moss flex items-center justify-center mb-3">
          <Bell className="h-6 w-6 text-cream" />
        </div>
        <div className="text-[9px] text-center text-stone leading-relaxed mb-3">
          Share this 6-character code with your climber only after the work is
          finished and payment is settled.
        </div>
        <div className="flex gap-1.5">
          {["A", "4", "F", "7", "K", "2"].map((d, i) => (
            <div
              key={i}
              className="h-8 w-7 rounded-lg border-2 border-moss bg-cream flex items-center justify-center font-display text-sm font-bold text-moss"
            >
              {d}
            </div>
          ))}
        </div>
        <div className="mt-3 text-[7px] text-stone text-center">
          Keep your code confidential
        </div>
      </div>
      <div className="absolute bottom-0 inset-x-0 p-2.5 border-t border-[#E8DCC2] bg-cream">
        <div className="text-[8px] text-center text-stone mb-1.5">
          Climber receives in cash on this order
        </div>
        <div className="text-center">
          <span className="font-display text-base font-bold text-leaf">
            ₹ 840.00
          </span>
        </div>
      </div>
    </div>
  );
}
