/**
 * Real, verified facts about the PARI app — sourced from the official
 * Privacy Policy & Terms and Conditions (Effective 30 December 2026).
 * Use these constants everywhere; do not invent company details.
 */

export const SITE_URL = "https://www.pariapp.online";

export const CONTACT = {
  operator: "PARI (Kerala Coconut Climbing Co.)",
  city: "Kannur, Kerala, India",
  email: "pari.the.app@gmail.com",
  grievance: "PARI Support",
  helpline: "+91 91883 59274",
  helplineHref: "tel:+919188359274",
  whatsappHref: "https://wa.me/919188359274",
} as const;

export const APP_FACTS = {
  pricePerTree: "₹70",
  treeRange: "1–60 trees",
  matchingRadius: "8.5 km",
  services: [
    "Coconut Plucking",
    "Arecanut Plucking",
    "Pepper Plucking",
    "Coconut Takeaway",
  ],
  payment: "Cash on Service",
  completionCodeLength: 6,
  languages: ["English", "Malayalam"],
  launchRegion: "Kerala",
  effectiveDate: "30 December 2026",
} as const;
