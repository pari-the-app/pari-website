import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SITE_URL } from "@/lib/site";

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
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PARI App | Kerala Coconut & Arecanut Plucking",
    template: "%s | PARI",
  },
  description:
    "Discover the PARI App, launching soon in Kerala for coconut, arecanut and pepper plucking. Verified local climbers, coconut takeaway, ₹70 per tree, and Cash on Service.",
  applicationName: "PARI",
  authors: [{ name: "PARI", url: SITE_URL }],
  creator: "PARI",
  publisher: "PARI",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/pari-icon.png",
  },
  openGraph: {
    title: "PARI App | Kerala Coconut & Arecanut Plucking",
    description:
      "Discover the PARI App, launching soon in Kerala for coconut, arecanut and pepper plucking. Verified local climbers, coconut takeaway, ₹70 per tree, and Cash on Service.",
    siteName: "PARI",
    type: "website",
    locale: "en_IN",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "PARI App | Kerala Coconut & Arecanut Plucking",
    description:
      "Discover the PARI App, launching soon in Kerala for coconut, arecanut and pepper plucking. Verified local climbers, coconut takeaway, ₹70 per tree, and Cash on Service.",
    images: ["/opengraph-image"],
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
