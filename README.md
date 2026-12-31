# PARI Website — Source Code

This archive contains the complete source code for the PARI marketing website (launch edition).

## About PARI

PARI is a harvest platform connecting Kerala's tree owners with verified local climbers for **coconut, arecanut and pepper plucking — plus coconut takeaway**. Bookings are **Cash on Service**: you pay 100% of the amount directly to the climber in cash on satisfactory completion, and **PARI takes no commission**.

The new PARI app is **launching soon across Kerala**, in English + Malayalam.

## What's Inside

```
src/
├── app/
│   ├── globals.css         # PARI nature-themed design system (cream/moss palette, Fraunces + Inter fonts)
│   ├── layout.tsx          # Root layout with metadata + Google fonts (Inter, Fraunces)
│   ├── page.tsx            # Home page composition (12 section components)
│   ├── privacy/page.tsx    # Privacy Policy page (/privacy)
│   └── terms/page.tsx      # Terms & Conditions page (/terms)
├── components/
│   ├── site/               # PARI-specific section components
│   │   ├── site-header.tsx          # Sticky nav, EN + ML language dropdown
│   │   ├── hero-section.tsx         # Headline, launch badge, phone mockup (orders, COD)
│   │   ├── stats-bar.tsx            # Fact strip: ₹70/tree, 1–60 trees, 8.5 km, 100% cash
│   │   ├── problem-solution.tsx     # Old way vs PARI way
│   │   ├── features-grid.tsx        # 9 real features (booking, matching, COD, completion code...)
│   │   ├── how-it-works.tsx         # Tabbed Customer / Worker flow, 5 steps each
│   │   ├── benefits-section.tsx     # Order summary card: ₹840 total, ₹0 commission, code A4F7K2
│   │   ├── app-preview.tsx          # 5 app screens (home, booking, status, worker, code)
│   │   ├── pricing-section.tsx      # ₹70/tree flat + Coconut Takeaway + Bulk Orders
│   │   ├── language-coverage.tsx    # EN + ML, Kerala launch map
│   │   ├── faq-section.tsx          # 9 questions with real facts + contact card
│   │   ├── download-cta.tsx         # Launching-soon store badges + contact card
│   │   ├── legal-page.tsx           # Shared Privacy Policy / Terms & Conditions layout
│   │   └── site-footer.tsx          # Real contact info, legal links
│   └── ui/                 # shadcn/ui components (New York style)
├── hooks/
│   ├── use-mobile.ts
│   └── use-toast.ts
├── lib/
│   ├── db.ts               # Prisma client
│   ├── site.ts             # Real contact + app facts (single source of truth)
│   └── utils.ts            # Tailwind cn() helper
prisma/
└── schema.prisma
public/
├── logo.svg
└── robots.txt
```

## Tech Stack

- Next.js 16 (App Router, Turbopack)
- TypeScript 5
- Tailwind CSS 4
- shadcn/ui component library
- Framer Motion (subtle animations)
- Lucide icons

Root files: `package.json`, `next.config.ts`, `tsconfig.json`, `tailwind.config.ts`, `postcss.config.mjs`, `components.json`, `eslint.config.mjs`, `.gitignore`, `bun.lock` (only needed if you use Bun — npm users can ignore it).

## How to Run Locally

> Scripts in `package.json` (`dev`, `build`, `start`) are plain `next` commands — they work on **Windows, macOS and Linux** with no Unix-only tools.

**Requirements**: [Node.js](https://nodejs.org) 20 or newer (LTS recommended).

1. **Extract the archive**:
   - Windows: right-click the `.zip` → *Extract All* (or `tar -xzf pari-website-source.tar.gz` in any modern terminal — both work).
   - macOS / Linux: `tar -xzf pari-website-source.tar.gz`

2. **Install dependencies**:
   ```bash
   npm install
   ```
   > Deprecation warnings (intersection-observer, recharts, eslint…) are harmless — they come from template dev-dependencies and do not affect the site. The same applies to the `npm audit` findings: they relate to dev tooling, not the running marketing site.

3. **Run the dev server**:
   ```bash
   npm run dev
   ```

4. **Open in your browser**: `http://localhost:3000`
   - Home: `/`
   - Privacy Policy: `/privacy`
   - Terms & Conditions: `/terms`

## Key Facts (real, from the app's Terms & Privacy Policy)

- **Pricing**: ₹70 per tree, flat — 1 to 60 trees per booking; 60+ trees via Bulk Orders (admin review).
- **Payment**: Cash on Service (COD) — pay 100% directly to the climber in cash on satisfactory completion.
- **Completion code**: 6-character code shared only after work is finished and payment settled.
- **Services**: Coconut Plucking, Arecanut Plucking, Pepper Plucking, Coconut Takeaway.
- **Matching**: approved climbers within an 8.5 km radius; first-come, first-served.
- **Verification**: government ID (Driving License, Voter ID, or PAN Card) + identity/background verification + admin approval.
- **Login**: email OTP or Google Sign-In; 18+ only.
- **Languages**: English + Malayalam.
- **Operator**: PARI (Kerala Coconut Climbing Co.), Kannur, Kerala, India.
- **Contact**: pari.the.app@gmail.com · +91 91883 59274 (Helpline / WhatsApp) · Grievance Officer: PARI Support.
- **Legal**: Privacy Policy and Terms & Conditions effective 30 December 2026, at `/privacy` and `/terms`.

## Customisation Pointers

- **Brand assets**: replace `public/logo.svg` with your real PARI logo
- **Contact details & facts**: in `src/lib/site.ts` (single source of truth — footer, FAQ, download CTA and legal pages all read from it)
- **App Store / Play Store URLs**: add real links in `src/components/site/download-cta.tsx` at launch
- **Pricing numbers**: in `src/components/site/pricing-section.tsx` (PLANS array)
- **FAQ content**: in `src/components/site/faq-section.tsx`
- **Legal content**: in `src/app/privacy/page.tsx` and `src/app/terms/page.tsx`
- **Languages supported**: in `src/components/site/site-header.tsx` and `language-coverage.tsx` (LANGUAGES array — both must match)

## Build for Production

```bash
npm run build   # builds the site (.next/)
npm run start  # serves the production build on port 3000
```

The build also outputs a self-contained server under `.next/standalone/` (via `output: "standalone"` in `next.config.ts`) — deployable to Vercel, Netlify, or any Node host.
