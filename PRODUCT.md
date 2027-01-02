# PRODUCT.md — The Oil Jar

## Product Identity
- **Business Name:** The Oil Jar (`https://theoiljar.co.za`)
- **Location:** Pretoria, Gauteng, South Africa
- **Founder:** Nicolette Raats (20 years' past experience in physiotherapy — not currently practising or registered with any regulatory body; passionate about natural, gentle ways of supporting family and friends)
- **Trusted Mentor & Supplier:** Dr. Denise Olivier, co-founder of **Oilgrow** (`https://oilgrow.co.za/`), providing pure South African essential oils backed by Certificates of Analysis (CoAs) for purity and traceability.
- **Faith & Values Anchor:** *Psalm 46:10* (*"Be still, and know that I am God"*). Appears subtly and consistently across product labels and brand touchpoints.
- **Primary Contact / WhatsApp:** `082 573 2527` (`https://wa.me/27825732527`)
- **Email (to be activated on Domains.co.za):** `info@theoiljar.co.za`

## Audience & Problem
Health-conscious South African households, women, and families in and around Pretoria seeking gentle, pure, trustworthy botanical essential oils, wellness rollers, natural skincare, and handmade soaps—without synthetic fillers, hype, or guesswork—plus relaxed, hands-on social workshops.

## Core Offerings
1. **Apothecary Catalogue (30 products):**
   - Wellness & Perfume Rollers (10 ml)
   - Natural Skincare & Lip Care (30 ml Anti-Ageing Skin Serum, 10 ml LipFix Botanical Balm)
   - Artisan Cold-Process Soaps (beeswax, honey, buttermilk, grass-fed tallow, pure essential oils)
   - Pure Essential Oils (10 ml, Oilgrow distributor) & Cold-Pressed Grapeseed Carrier Oil (200 ml)
2. **Hands-On Workshops & Private Gatherings:**
   - Introduction to Essential Oil Blending (`R 60` per roller · 4 for `R 220`)
   - Make Your Own Perfume Roller (`R 180` per person + bonus pencil perfume)
   - Anointing Oil Blending Workshop (`R 150` per person)
   - Personalised Party Workshops (relaxed, social Tupperware-style gatherings hosted at homes, church groups, or venues in Pretoria)
3. **Mentorship & Transparency:**
   - Dedicated editorial interview page honouring Dr. Denise Olivier and Oilgrow (`oilgrow.co.za`) to establish dual credibility and explain CoA-backed purity.

## Surface Mode & Conversions
- **Surface Mode:** `Persuade` (editorial brand showcase, warm trust-building storytelling, browsable catalogue, workshop invitations).
- **Primary Conversion Actions (Current Phase):**
  1. Direct WhatsApp enquiry/order (`082 573 2527`) with pre-filled product/workshop message
  2. Website enquiry form (`/api/contact.php` on Domains.co.za cPanel)
  3. Workshop & private party booking requests
- **Planned Future Phase:** Optional online payment gateway integration (Payfast or Yoco) with server-verified pricing from `catalog/products.csv`.

## Content & Price Management
- Product catalog lives in **`catalog/products.csv`** (UTF-8 with BOM so Microsoft Excel opens and saves cleanly).
- Every `npm run build` validates the spreadsheet against a strict Zod schema in `src/data/products.ts` and regenerates the static catalogue pages.
- Editing prices, adding items, toggling `inStock` or `featured`, or updating image paths requires only editing `catalog/products.csv` in Excel (or asking an agent to update it).

## Tone & Language Rules
- Warm, calm, grounded, honest, and knowledgeable—never pushy, overly clinical, or hyped.
- South African / UK English spelling (`natural`, `moisturising`, `vapourisation`, `soothing`, `anti-ageing`, `personalised`, `catalogue`).
- Non-medical compliance: describe cosmetic and traditional aromatherapy benefits gently without claiming cures.
