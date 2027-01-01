import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

export const metadata: Metadata = {
  title: "PARI — Book Verified Climbers for Coconut, Arecanut & Pepper Plucking · Kerala",
  description:
    "PARI connects Kerala's tree owners with verified local climbers for coconut, arecanut and pepper plucking and coconut takeaway. ₹70 per tree, Cash on Service — 100% of the payment goes to the climber.",
  keywords: [
    "PARI",
    "coconut plucking",
    "arecanut plucking",
    "pepper plucking",
    "coconut takeaway",
    "Kerala harvest",
    "climbers",
    "harvest services",
    "tree plucking",
    "on-demand agriculture",
  ],
  authors: [{ name: "PARI" }],
  icons: {
    icon: "/pari-icon.png",
  },
  openGraph: {
    title: "PARI — Book Verified Climbers for Coconut, Arecanut & Pepper Plucking · Kerala",
    description:
      "Book verified climbers near you for coconut, arecanut and pepper plucking. ₹70 per tree, Cash on Service — 100% of the payment goes to the climber.",
    siteName: "PARI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PARI — Book Verified Climbers for Coconut, Arecanut & Pepper Plucking · Kerala",
    description:
      "Book verified climbers near you for coconut, arecanut and pepper plucking. ₹70 per tree, Cash on Service — 100% to the climber.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${fraunces.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
