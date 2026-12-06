# Huurbaken

Bilingual (**NL | EN**) institutional web application for **Huurbaken** — a fictional German residential real estate company that buys rented homes, multi-family buildings, and residential portfolios directly from property owners.

**Primary Goal:** Enable landlords to discreetly submit their property and contact details so Huurbaken can respond within 48 hours with a non-binding indicative offer.

---

## Brand Identity

### Logo & Favicon (Custom PNG)
Geometric safe-harbor monogram combining a pitched residential roof with a lighthouse/beacon light beam (*huur* = rent, *baken* = beacon):

- **Full Horizontal Lockup (Dark):** [`public/huurbaken-logo.png`](./public/huurbaken-logo.png)
- **Full Horizontal Lockup (Light):** [`public/huurbaken-logo-light.png`](./public/huurbaken-logo-light.png)
- **Favicon (512×512):** [`public/favicon.png`](./public/favicon.png) (also wired as [`src/app/icon.png`](./src/app/icon.png))

### Color Palette

| Role | Name | Hex Code | Usage |
| :--- | :--- | :--- | :--- |
| Primary Brand | Deep Slate Navy | `#0F2439` | Headings, trust strip, institutional panels, footer |
| Secondary | Architectural Forest | `#1E4D3B` | Continuity accents, checkmarks, positive comparison states |
| Warm Accent | Terracotta Copper | `#C86D51` | Primary CTAs, beacon lantern, active step highlights |
| Accent Hover | Deep Copper | `#B25B40` | Hover state for primary action buttons |
| Background | Warm Alabaster | `#F8F7F4` | Editorial page canvas |
| Surface | Pure Crisp White | `#FFFFFF` | Cards, valuation flow container, inputs |
| Text Primary | Charcoal Ink | `#181C20` | Primary body copy |
| Text Muted | Cool Stone | `#5A6572` | Secondary copy, captions, table labels |
| Border | Subtle Hairline | `#E2E0D8` | Dividers, card borders, input outlines |

### Typography (Google Fonts via `next/font/google`)

- **Headings:** **Plus Jakarta Sans** (Weights `500`, `600`, `700`, `800`)
- **Body & UI:** **Inter** (Weights `400`, `500`, `600` with `tabular-nums` for financial figures and counters)

---

## Key Features & Pages

- **Instant Bilingual Switching (`NL | EN`):** Persistent language toggle in the sticky navbar (`useSyncExternalStore` + `localStorage`) that switches all copy instantaneously without losing progress in the 3-step lead form.
- **Interactive 3-Step Property Valuation & Lead Capture Flow (`/#waardebepaling`):**
  1. **Step 1 — Property Type:** Single rented apartment, rented house, multi-family building, or portfolio (also pre-selectable directly from the Hero quick-start widget).
  2. **Step 2 — Key Details:** City/postal code, unit count, approximate annual net rent (*kale jaarhuur*) with live preliminary indicative range preview, and desired handover timeline.
  3. **Step 3 — Owner Contact Details:** Full name, email, phone, optional notes, GDPR/AVG consent validation, and confirmation view with reference ID and 48-hour next-step timeline.
- **Home (`/`):** Hero with embedded Step 1 quick-start widget, centered animated viewport counter Trust Strip (`€180M+`, `48h`, `0%`, `100%`), 3-step How It Works, Huurbaken vs. Traditional Broker comparison (stacked cards on mobile, table on tablet/desktop), What We Buy cards with editorial architectural photography, Valuation Flow, FAQ Accordion, and Institutional Trust Badges.
- **How It Works (`/werkwijze`):** Detailed 4-phase acquisition roadmap, documentation checklist, and off-market safeguards.
- **About (`/over-ons`):** German institutional capital backing, long-term buy-and-hold (*Bestandshalter*) philosophy, and acquisition criteria.
- **Recent Acquisitions (`/transacties`):** Filterable illustrative case studies clearly marked as test data.
- **Contact (`/contact`):** Direct confidential contact desk with Amsterdam & Frankfurt office details and server-validated `/api/contact` form.
- **Privacy (`/privacy`):** GDPR / AVG compliance page.
- **Brand Kit (`/brand`):** Interactive brand guidelines showcase with downloadable PNG logo & favicon files, one-click hex color swatches, and typography specimens.
- **Fully Responsive:** Tailored layouts across phone (`320px+`), tablet (`640px–1023px`), and desktop (`1024px+`).

---

## Tech Stack

- **Framework:** Next.js 16.5.0 (App Router, Turbopack, Cache Components)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **UI & Motion:** `lucide-react`, `framer-motion`, Next.js `<Image>` optimization

---

## Local Development & Verification

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Ready for zero-config deployment on Vercel.
