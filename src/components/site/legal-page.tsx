"use client";

import Link from "next/link";
import { ArrowLeft, CalendarDays, Leaf, Mail, Phone } from "lucide-react";
import { CONTACT } from "@/lib/site";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";

export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "nested"; items: { text: string; children: string[] }[] };

export type LegalSection = {
  heading: string;
  blocks: LegalBlock[];
};

export function LegalPage({
  title,
  effectiveDate,
  intro,
  sections,
}: {
  title: string;
  effectiveDate: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background paper-texture">
      <SiteHeader />
      <main className="flex-1">
        {/* Page hero */}
        <section className="relative pt-32 sm:pt-36 pb-12 sm:pb-16 bg-cream border-b border-[#E8DCC2] overflow-hidden">
          <div className="pointer-events-none absolute -top-24 -right-24 h-[320px] w-[320px] rounded-full bg-[#E8DCC2] blur-3xl opacity-70" />
          <div className="pointer-events-none absolute top-10 -left-28 h-[260px] w-[260px] rounded-full bg-[#5C7C4A]/10 blur-3xl" />
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-stone hover:text-moss transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to PARI home
            </Link>
            <div className="mt-5 flex items-center gap-2.5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-moss text-cream">
                <Leaf className="h-5 w-5" />
              </span>
              <span className="text-xs uppercase tracking-[0.18em] font-medium text-stone">
                PARI · Legal
              </span>
            </div>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold leading-tight text-bark tracking-tight">
              {title}
            </h1>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D9CFB8] bg-cream-soft px-3.5 py-1.5 text-xs sm:text-sm font-medium text-stone">
              <CalendarDays className="h-4 w-4 text-moss" />
              Effective Date: {effectiveDate}
            </div>
            <p className="mt-6 max-w-3xl text-base sm:text-lg leading-relaxed text-stone">
              {intro}
            </p>
          </div>
        </section>

        {/* Body */}
        <section className="py-12 sm:py-16 bg-[#FBF8F1]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-10">
              {sections.map((section, i) => (
                <article
                  key={section.heading}
                  className="rounded-2xl border border-[#D9CFB8] bg-cream-soft p-6 sm:p-8"
                >
                  <h2 className="flex items-baseline gap-3 font-display text-xl sm:text-2xl font-semibold text-bark">
                    <span className="text-sm font-mono font-semibold text-terracotta">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {section.blocks.map((block, j) => {
                      if (block.type === "p") {
                        return (
                          <p
                            key={j}
                            className="text-sm sm:text-[15px] leading-relaxed text-stone"
                          >
                            {block.text}
                          </p>
                        );
                      }
                      if (block.type === "ul") {
                        return (
                          <ul key={j} className="space-y-2.5">
                            {block.items.map((item, k) => (
                              <li
                                key={k}
                                className="flex gap-3 text-sm sm:text-[15px] leading-relaxed text-stone"
                              >
                                <Leaf className="h-3.5 w-3.5 mt-1 flex-shrink-0 text-moss/70" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        );
                      }
                      return (
                        <div key={j} className="space-y-3">
                          {block.items.map((item, k) => (
                            <div key={k}>
                              <div className="flex gap-3 text-sm sm:text-[15px] leading-relaxed text-stone">
                                <Leaf className="h-3.5 w-3.5 mt-1 flex-shrink-0 text-moss/70" />
                                <span>{item.text}</span>
                              </div>
                              {item.children.length > 0 && (
                                <ul className="mt-2 ml-6 sm:ml-8 space-y-1.5">
                                  {item.children.map((child, m) => (
                                    <li
                                      key={m}
                                      className="flex gap-3 text-sm sm:text-[15px] leading-relaxed text-stone/90"
                                    >
                                      <span className="mt-2 h-1 w-1 rounded-full bg-terracotta flex-shrink-0" />
                                      <span>{child}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>

            {/* Contact strip */}
            <div className="mt-10 rounded-2xl border border-moss/30 bg-moss text-cream p-6 sm:p-8">
              <h3 className="font-display text-lg sm:text-xl font-semibold">
                Questions about this document?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/80">
                Reach the PARI team — Grievance Officer: {CONTACT.grievance}.
              </p>
              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cream text-bark h-11 px-6 text-sm font-semibold hover:bg-cream/90 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  {CONTACT.email}
                </a>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 text-cream h-11 px-6 text-sm font-semibold hover:bg-cream/10 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  {CONTACT.helpline}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
