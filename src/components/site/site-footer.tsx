"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT } from "@/lib/site";

const FOOTER_LINKS = [
  {
    title: "Explore",
    links: [
      { label: "Features", href: "/#features" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Money", href: "/#money" },
      { label: "Pricing", href: "/#pricing" },
      { label: "FAQ", href: "/#faq" },
      { label: "Download", href: "/#download" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative bg-bark text-cream mt-auto">
      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/pari_logo.png"
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />
              <span className="flex flex-col leading-none">
                <span className="font-display text-2xl font-semibold">
                  PARI
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-cream/60 font-medium">
                  Harvest · On Demand
                </span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-cream/70 max-w-sm">
              PARI is a harvest platform connecting Kerala&apos;s tree owners
              with verified local climbers for coconut, arecanut and pepper
              plucking — and coconut takeaway. Every booking is Cash on
              Service: you pay the climber directly, and PARI takes no
              commission.
            </p>

            <div className="mt-6 space-y-2 text-sm text-cream/70">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 text-leaf flex-shrink-0" />
                <span>
                  {CONTACT.operator}
                  <br />
                  {CONTACT.city}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-leaf flex-shrink-0" />
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:text-cream"
                >
                  {CONTACT.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-leaf flex-shrink-0" />
                <a
                  href={CONTACT.helplineHref}
                  className="hover:text-cream"
                >
                  {CONTACT.helpline}{" "}
                  <span className="text-cream/50">(Helpline / WhatsApp)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-2 gap-6 lg:pl-10">
            {FOOTER_LINKS.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs uppercase tracking-[0.18em] font-semibold text-cream/60">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-cream/75 hover:text-leaf transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {/* Languages chip column */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.18em] font-semibold text-cream/60">
                Languages
              </h4>
              <ul className="mt-4 space-y-2.5">
                <li className="text-sm text-cream/75">English</li>
                <li className="text-sm text-cream/75">മലയാളം (Malayalam)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/60">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>© {new Date().getFullYear()} {CONTACT.operator}.</span>
              <span className="hidden sm:inline">·</span>
              <span>Grievance Officer: {CONTACT.grievance}</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="hover:text-cream">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-cream">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
