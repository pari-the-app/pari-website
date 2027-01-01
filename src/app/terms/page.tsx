import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read PARI's terms for customers and independent climbers, including bookings, pricing, Cash on Service payments, and platform rules.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms & Conditions | PARI",
    description:
      "The terms that govern use of the PARI mobile application. Effective 30 December 2026.",
    siteName: "PARI",
    type: "website",
    locale: "en_IN",
    url: "/terms",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "PARI harvest services in Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | PARI",
    description:
      "The terms that govern use of the PARI mobile application. Effective 30 December 2026.",
    images: ["/opengraph-image"],
  },
};

const SECTIONS = [
  {
    heading: "Platform Role",
    blocks: [
      {
        type: "p",
        text: "PARI is a technology platform that connects customers seeking tree-plucking or coconut takeaway services (primarily across Kerala) with local climbers/workers. PARI does not directly perform physical tree-climbing services.",
      },
    ],
  },
  {
    heading: "Eligibility & Account Security",
    blocks: [
      {
        type: "ul",
        items: [
          "You must be at least 18 years old and provide accurate information.",
          "You are responsible for keeping your email OTP and 6-character order completion code confidential.",
        ],
      },
    ],
  },
  {
    heading: "Terms for Customers",
    blocks: [
      {
        type: "nested",
        items: [
          {
            text: "Pricing & Payment: Tree-plucking services are priced at ₹70 per tree (1 to 60 trees per booking; 60+ trees are handled via Bulk Orders). All bookings are Cash on Service (COD)—you agree to pay 100% of the order amount directly to the climber in cash upon satisfactory completion.",
            children: [],
          },
          {
            text: "Completion Code: You must share the 6-character completion code with the climber only after the work is finished and payment is settled.",
            children: [],
          },
          {
            text: "Cancellations: You may cancel a pending or accepted order within 24 hours of placing it.",
            children: [],
          },
          {
            text: "Safe Access: You agree to provide safe, lawful access to the trees/property listed in your booking.",
            children: [],
          },
        ],
      },
    ],
  },
  {
    heading: "Terms for Independent Workers / Climbers",
    blocks: [
      {
        type: "nested",
        items: [
          {
            text: "Independent Contractor Status: Workers/climbers using PARI are independent service providers, not employees, agents, or representatives of PARI. You are solely responsible for your own work, safety gear, tools, taxes, and insurance.",
            children: [],
          },
          {
            text: "Verification & Approval: You must submit valid government ID (Driving License, Voter ID, or PAN Card), a photo, and consent to identity and background verification. Only admin-approved workers may accept orders.",
            children: [],
          },
          {
            text: "Accepting & Completing Jobs: Orders are accepted on a first-come, first-served basis. You receive 100% of the cash payment directly from the customer. Do not mark an order complete without obtaining the customer's 6-character completion code.",
            children: [],
          },
          {
            text: "Worker Cancellations: You may release an accepted order back to pending within 24 hours of acceptance if you cannot fulfill it.",
            children: [],
          },
          {
            text: "Conduct: You agree to behave professionally, follow safety practices, and respect customer property.",
            children: [],
          },
        ],
      },
    ],
  },
  {
    heading: "Coconut Takeaway & Bulk Orders",
    blocks: [
      {
        type: "p",
        text: "Coconut Takeaway and Bulk Order (60+ trees) requests are subject to admin review, availability, and separate coordination.",
      },
    ],
  },
  {
    heading: "Limitation of Liability",
    blocks: [
      {
        type: "p",
        text: "Tree climbing and harvesting carry inherent physical risks. To the maximum extent permitted by law, PARI is not liable for any personal injury, property damage, payment disputes, or losses arising from services performed between customers and independent climbers.",
      },
    ],
  },
  {
    heading: "Account Suspension & Termination",
    blocks: [
      {
        type: "p",
        text: "PARI may suspend or terminate accounts that provide false KYC details, misuse the completion code, engage in unsafe or abusive behavior, or violate these terms.",
      },
    ],
  },
  {
    heading: "Governing Law & Contact",
    blocks: [
      {
        type: "p",
        text: "These Terms are governed by the laws of India, with jurisdiction in Kerala. Questions? Contact pari.the.app@gmail.com.",
      },
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      effectiveDate="30 December 2026"
      intro="By creating an account or using the PARI mobile application, you agree to these Terms & Conditions."
      sections={SECTIONS}
    />
  );
}
