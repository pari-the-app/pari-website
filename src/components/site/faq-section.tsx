"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle, Mail, Phone } from "lucide-react";
import { CONTACT } from "@/lib/site";
import { Button } from "@/components/ui/button";

const FAQS = [
  {
    q: "What services does PARI offer?",
    a: "Four services: Coconut Plucking, Arecanut Plucking, Pepper Plucking, and Coconut Takeaway. Tree-plucking bookings cover 1 to 60 trees — anything above 60 trees is handled via Bulk Orders, with admin review and separate coordination.",
  },
  {
    q: "How much does it cost?",
    a: "Tree-plucking services are priced at ₹70 per tree, flat. 1 to 60 trees per booking; 60+ trees go through Bulk Orders. Payment is Cash on Service — you pay 100% of the order amount directly to the climber in cash upon satisfactory completion.",
  },
  {
    q: "How do I pay? Is there a wallet or card payment?",
    a: "No — all PARI bookings are Cash on Service (COD). You pay the entire amount in cash, directly to the climber, once the work is satisfactorily done. PARI takes no commission, so every rupee you hand over goes to the climber.",
  },
  {
    q: "What is the 6-character completion code?",
    a: "When your order finishes, you share your 6-character completion code with the climber — but only after the work is finished and payment is settled. The climber enters it to close the order. Keep it confidential: it's what stops an order being marked complete before it's truly done.",
  },
  {
    q: "How are climbers verified?",
    a: "Every climber submits a valid government ID (Driving License, Voter ID, or PAN Card), a photo, and their experience and daily climbing capacity. They also consent to identity and background verification. Only admin-approved climbers can accept orders.",
  },
  {
    q: "How does matching work?",
    a: "Your order is matched with approved climbers within an 8.5 km radius of your property, and their availability is synced live. Orders are accepted on a first-come, first-served basis. Once a climber accepts, contact details (name, phone, address, and a Google Maps link) are shared between you both so the job gets done smoothly.",
  },
  {
    q: "Can I cancel an order?",
    a: "Yes — you can cancel a pending or accepted order within 24 hours of placing it. Climbers can also release an accepted order back to pending within 24 hours of acceptance if they cannot fulfill it.",
  },
  {
    q: "What data does PARI collect, and how is it used?",
    a: "PARI collects your account details, saved addresses and GPS coordinates (used to match you with nearby climbers), booking information, and — for workers — ID documents for verification. The full detail is in our Privacy Policy, and the rules of using the platform are in our Terms & Conditions (linked in the footer).",
  },
  {
    q: "How do I sign in? Who can use PARI?",
    a: "Sign in with an email OTP or Google Sign-In. PARI is for users 18 years and older, providing accurate information — whether you're a customer booking a harvest or a climber applying for work.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="relative py-20 sm:py-28 bg-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: heading + contact */}
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
              <span className="h-px w-8 bg-terracotta" />
              Questions
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-bark tracking-tight">
              Everything you might want to ask.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-stone">
              Can&apos;t find your answer here? Reach the PARI team directly —
              or read the Privacy Policy and Terms in the footer.
            </p>

            <div className="mt-6 rounded-2xl border border-[#D9CFB8] bg-cream-soft p-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-moss/10 text-moss">
                  <HelpCircle className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-bark">
                    Still stuck?
                  </div>
                  <div className="text-xs text-stone">
                    Grievance Officer: {CONTACT.grievance}
                  </div>
                </div>
              </div>
              <a href={`mailto:${CONTACT.email}`}>
                <Button
                  variant="outline"
                  className="mt-4 w-full bg-cream hover:bg-cream-soft border-[#D9CFB8] text-bark hover:text-moss rounded-full h-10 gap-2"
                >
                  <Mail className="h-4 w-4" />
                  {CONTACT.email}
                </Button>
              </a>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  className="mt-2 w-full bg-cream hover:bg-cream-soft border-[#D9CFB8] text-bark hover:text-moss rounded-full h-10 gap-2"
                >
                  <Phone className="h-4 w-4" />
                  {CONTACT.helpline}
                </Button>
              </a>
            </div>
          </div>

          {/* Right: accordion */}
          <div className="lg:col-span-8">
            <Accordion
              type="single"
              collapsible
              defaultValue="item-0"
              className="space-y-3"
            >
              {FAQS.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="rounded-2xl border border-[#D9CFB8] bg-cream-soft px-5 data-[state=open]:border-moss/40 data-[state=open]:bg-cream-soft data-[state=open]:shadow-sm transition-all"
                >
                  <AccordionTrigger className="text-left font-display text-base sm:text-lg font-semibold text-bark hover:no-underline py-5 [&[data-state=open]>svg]:text-terracotta [&[data-state=open]>svg]:rotate-45">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm sm:text-[15px] leading-relaxed text-stone pb-5">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
