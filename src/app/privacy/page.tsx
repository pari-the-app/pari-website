import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read PARI's privacy policy to learn how we collect, use, share, and protect personal information in our harvest booking platform.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy | PARI",
    description:
      "How PARI collects, uses, shares, and protects personal information. Effective 30 December 2026.",
    siteName: "PARI",
    type: "website",
    locale: "en_IN",
    url: "/privacy",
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
    title: "Privacy Policy | PARI",
    description:
      "How PARI collects, uses, shares, and protects personal information. Effective 30 December 2026.",
    images: ["/opengraph-image"],
  },
};

const SECTIONS = [
  {
    heading: "Information We Collect",
    blocks: [
      {
        type: "ul",
        items: [
          "Account & Contact Information: Full name, email address (used for OTP or Google Sign-In verification), and 10-digit mobile number.",
          "Address & Location Information: Street address, city, pincode, address label (Home/Work/Other), Google Maps link, and GPS coordinates (used to match customers with nearby climbers within an 8.5 km radius and sync worker availability).",
          "Booking & Service Information: Selected service (Coconut Plucking, Arecanut Plucking, Pepper Plucking, or Coconut Takeaway), tree count or coconut quantity, preferred service date, order status, and 6-character completion code.",
          "Worker / Climber Verification Information (Workers Only): Date of birth, gender, Government ID type (Driving License, Voter ID, or PAN Card), uploaded ID document image, passport-size photo/selfie, years of experience, daily climbing capacity, preferred service area, and identity/background verification consent.",
          "Device & Notification Data: OneSignal push subscription ID and notification preferences to send order and verification updates.",
        ],
      },
    ],
  },
  {
    heading: "How We Use Your Information",
    blocks: [
      {
        type: "ul",
        items: [
          "Verify user accounts via email OTP or Google Sign-In.",
          "Match customer bookings with approved, nearby climbers.",
          "Review and approve worker/climber applications and KYC documents.",
          "Manage Coconut Takeaway and Bulk Order requests.",
          "Send push notifications for order acceptance, cancellation, completion, and worker approval.",
          "Maintain safety, prevent fraud, and improve app performance.",
        ],
      },
    ],
  },
  {
    heading: "Data Sharing & Third-Party Services",
    blocks: [
      {
        type: "p",
        text: "We do not sell your personal information. We share data only as needed to operate PARI:",
      },
      {
        type: "nested",
        items: [
          {
            text: "Between Customers & Workers: When an order is placed/accepted, relevant contact details (name, phone number, address, and Google Maps link) are shared between the customer and the assigned climber to complete the service.",
            children: [],
          },
          {
            text: "Service Providers:",
            children: [
              "Google Firebase (authentication including Google Sign-In, database, and cloud functions)",
              "Cloudinary (secure storage of worker verification photos and ID documents)",
              "OneSignal (push notification delivery)",
              "Brevo (transactional email delivery for login OTPs)",
            ],
          },
          {
            text: "Legal Requirements: Government or law enforcement authorities when required by law.",
            children: [],
          },
        ],
      },
    ],
  },
  {
    heading: "Location Data",
    blocks: [
      {
        type: "p",
        text: "Precise and coarse location is used only while using the app to capture property/worker coordinates and match nearby climbers. You can deny location permission, though nearby matching may be limited.",
      },
    ],
  },
  {
    heading: "Data Security & Retention",
    blocks: [
      {
        type: "p",
        text: "We use Firebase authentication and access controls to safeguard your data. We retain account and order records only as long as your account is active or as required for legal, safety, and operational purposes.",
      },
    ],
  },
  {
    heading: "Account Deletion & Your Rights",
    blocks: [
      {
        type: "p",
        text: "You may update your profile in the app at any time. You can permanently delete your account and active profile/KYC data directly in the app via Delete Account (in Profile or Worker Dashboard) or by emailing pari.the.app@gmail.com. Minimal transaction, order, and fraud-prevention records may be retained for safety, legal compliance, and dispute resolution.",
      },
    ],
  },
  {
    heading: "Children's Privacy",
    blocks: [
      {
        type: "p",
        text: "PARI is not intended for individuals under 18 years of age. We do not knowingly collect data from minors.",
      },
    ],
  },
  {
    heading: "Operator, Grievance Officer & Contact Us",
    blocks: [
      {
        type: "ul",
        items: [
          "Operator: PARI (Kerala Coconut Climbing Co.), Kannur, Kerala, India",
          "Grievance Officer: PARI Support",
          "Email: pari.the.app@gmail.com",
          "Helpline / WhatsApp: +91 91883 59274",
        ],
      },
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      effectiveDate="30 December 2026"
      intro='PARI ("we", "our", or "us") operates the PARI mobile application. This Privacy Policy explains how we collect, use, share, and protect your information.'
      sections={SECTIONS}
    />
  );
}
