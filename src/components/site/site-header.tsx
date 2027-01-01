"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Money", href: "/#money" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-cream/85 backdrop-blur-md border-b border-[#D9CFB8] shadow-[0_4px_20px_-12px_rgba(43,33,24,0.18)]"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <Image
              src="/pari_logo.png"
              alt=""
              width={40}
              height={40}
              className="h-9 w-9 rounded-full object-cover shadow-sm transition-transform group-hover:scale-105 sm:h-10 sm:w-10"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-bark">
                PARI
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-stone font-medium">
                Harvest · On Demand
              </span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 text-sm font-medium text-bark/80 hover:text-moss hover:bg-moss/5 rounded-md transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2">
            <Link href="/#download">
              <Button
                size="sm"
                className="bg-moss hover:bg-moss/90 text-cream rounded-full px-5 shadow-sm"
              >
                Get the App
              </Button>
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <div className="lg:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-bark hover:bg-moss/5"
                  aria-label="Open menu"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[88%] max-w-sm bg-cream border-l-[#D9CFB8] p-0"
                aria-describedby={undefined}
              >
                <SheetTitle className="sr-only">PARI navigation menu</SheetTitle>
                <SheetDescription className="sr-only">
                  Choose a section to navigate to, switch language, or download the PARI app.
                </SheetDescription>
                <div className="flex items-center justify-between px-5 h-16 border-b border-[#E8DCC2]">
                  <div className="flex items-center gap-2">
                    <Image
                      src="/pari_logo.png"
                      alt=""
                      width={32}
                      height={32}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                    <span className="font-display text-lg font-semibold text-bark">
                      PARI
                    </span>
                  </div>
                  <SheetClose asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-bark"
                      aria-label="Close menu"
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </SheetClose>
                </div>
                <nav className="flex flex-col gap-1 p-4">
                  {NAV_LINKS.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <Link
                        href={link.href}
                        className="px-3 py-3 rounded-lg text-base font-medium text-bark hover:bg-moss/5 hover:text-moss transition-colors"
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
                <div className="mt-auto px-5 pb-8 space-y-3">
                  <SheetClose asChild>
                    <Link href="/#download">
                      <Button className="w-full bg-moss hover:bg-moss/90 text-cream rounded-full h-11">
                        Get the App
                      </Button>
                    </Link>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
