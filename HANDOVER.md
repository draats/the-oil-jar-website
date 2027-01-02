# The Oil Jar — Project Handover & Organiser

A single-page reference guide to keep everything for **The Oil Jar** website organised, easy to update, and ready for launch on **Domains.co.za**.

---

## 1. Project Snapshot

| Item | Details |
| :--- | :--- |
| **Business** | The Oil Jar (Pretoria, Gauteng, South Africa) |
| **Local Project Folder** | `C:\Users\user\Downloads\The Oil jar website` |
| **Private GitHub Repo** | https://github.com/draats/the-oil-jar-website (branch: `main`) |
| **Live Domain (Canonical)** | `https://theoiljar.co.za` (`www.` and `http://` automatically redirect to HTTPS non-`www`) |
| **Hosting Provider** | Domains.co.za (LiteSpeed / cPanel) |
| **WhatsApp / Phone** | `082 573 2527` (`https://wa.me/27825732527`) |
| **Business Email (to set up)** | `info@theoiljar.co.za` |
| **Tech Stack** | Astro 5 (fast static website), self-hosted fonts (`Montserrat`, `Lora`, `Lato`), Excel-friendly `catalog/products.csv` validated with Zod, `@astrojs/sitemap` |

---

## 2. Site Map & Pages

Every page lives inside `src/pages/` and shares the same header, footer, logo, and WhatsApp button.

| URL | Source File | What It Covers |
| :--- | :--- | :--- |
| `/` | `src/pages/index.astro` | Home page overview, hero, featured products, workshop highlights, mentor teaser & trust strip |
| `/catalog/` | `src/pages/catalog.astro` | Full browsable apothecary catalogue (30 products) with category filters & quick-view popup |
| `/workshops/` | `src/pages/workshops.astro` | The 3 core Pretoria workshops, workshop testimonials & personalised party workshops |
| `/journal/` | `src/pages/journal/index.astro` | Nicolette's Botanical Journal (Markdown blog posts in `src/content/journal/`) |
| `/about/` | `src/pages/about.astro` | Nicolette's story (20 years' past physio experience) — portrait & story placeholders ready |
| `/mentor/` | `src/pages/mentor.astro` | Interview feature honouring Dr. Denise Olivier & **Oilgrow** (`https://oilgrow.co.za/`) |
| `/contact/` | `src/pages/contact.astro` | Enquiry form (`/api/contact.php`) with POPIA consent, pre-filled requests & WhatsApp details |
| `/brand-kit/` | `src/pages/brand-kit.astro` | Polished SVG logo download studio (SVG + PNG exports & small-print previews) |
| `/privacy/` | `src/pages/privacy.astro` | POPIA-aligned Privacy Policy (Information Officer: Nicolette Raats, no tracking cookies) |
| `/terms/` | `src/pages/terms.astro` | Terms of Use, 48-hour workshop cancellation policy & Cosmetic / Non-Medical Disclaimer |
| `/404.html` | `src/pages/404.astro` | Friendly "page not found" page wired into `public/.htaccess` |

---

## 3. Important Files & Docs Cheat Sheet

| File / Folder | Purpose |
| :--- | :--- |
| `catalog/products.csv` | **Excel spreadsheet** for all products, prices, categories, stock flags & featured picks |
| `catalog/testimonials.csv` | **Excel spreadsheet** for client testimonials (`general`, `workshop`, `product`) |
| `src/content/journal/` | **Markdown blog posts** for Nicolette's Journal (`/journal/`) — 1 `.md` file per article |
| `src/data/workshops.ts` | Workshop titles, prices, venues & descriptions |
| `public/assets/logo/` | Polished vector SVG logos (`logo-light.svg`, `logo-dark.svg`, badges, mark & favicon) |
| `public/assets/images/` | Website photos (store Nicolette's portrait & real product photos here) |
| `PRODUCT.md` | Business identity, audience, tone of voice & SA/UK English rules |
| `DESIGN.md` | Official *Botanical Apothecary* colours, typography & layout guidelines |
| `DEPLOY.md` | Step-by-step Domains.co.za cPanel, email, SSL & GitHub Actions deployment guide |
| `public/api/contact.php` | Contact form backend email handler for Domains.co.za cPanel |
| `public/.htaccess` | HTTPS + non-`www` redirects, `/404.html` handler, security blocks & caching |
| `.github/workflows/deploy.yml` | Automated cloud build & FTPS upload workflow (manual until FTP secrets are added) |

---

## 4. How to Update Products & Preview Locally

### Editing Products & Prices in Excel
1. Open **`catalog/products.csv`** in Microsoft Excel (saved as UTF-8 with BOM).
2. Update prices (`priceZar`), stock (`inStock`: `true`/`false`), home-page picks (`featured`: `true`/`false`), or image paths (`image`).
3. Keep `category` as one of: `rollers`, `skincare`, `soaps`, `essential-oils`.
4. Save as **CSV UTF-8 (Comma delimited)**.

### Previewing Changes on Your Computer
Open PowerShell in `C:\Users\user\Downloads\The Oil jar website` and run:
```powershell
npm.cmd run build
npm.cmd run preview
```
Then open `http://127.0.0.1:4321` in your browser. (`npm.cmd run build` checks every row in `catalog/products.csv` for typos automatically.)

### Backing Up to GitHub
```powershell
git add .
git commit -m "Describe your update"
git push origin main
```

---

## 5. Master To-Do Lists

### Completed Foundations
- [x] Polished vector SVG logo suite (works crisply on light, dark, small & large prints)
- [x] Astro 5 multi-page website (7 pages + custom 404 page + sitemap)
- [x] Official *Botanical Apothecary* brand kit locked in with self-hosted WOFF2 fonts
- [x] 30 real products extracted from Canva into Excel-friendly `catalog/products.csv`
- [x] Impeccable design audit & live browser QA completed (desktop + mobile)
- [x] Private GitHub repository created & backed up (`draats/the-oil-jar-website`)

### To-Do List 1: Content, Photos & Testimonials
- [ ] Add **Nicolette's portrait photo** to `public/assets/images/nicolette.jpg`
- [ ] Write & drop in **Nicolette's personal story** in `src/pages/about.astro`
- [ ] Get **Dr. Denise Olivier's interview answers/quotes** for `src/pages/mentor.astro` (and remove the draft banner note)
- [ ] Take/add **real product photos** in `public/assets/images/` and link them in `catalog/products.csv`
- [ ] Finalise **ZAR prices & `inStock` status** for all 30 items in `catalog/products.csv`
- [x] **Set up Client Testimonials structure (`catalog/testimonials.csv` — Excel-friendly):**
  - [x] **Workshops testimonials** → wired into `/workshops/`
  - [x] **Product testimonials** → wired into `/catalog/`
  - [x] **General / featured testimonials** → wired into Home page `/`
  - [ ] Replace the 6 sample quotes in `catalog/testimonials.csv` with real customer quotes & set `isPlaceholder` to `false`
- [x] **Build Nicolette's Blog / Journal (`/journal/`):**
  - [x] Astro Content Collection (`src/content/journal/*.md`) with 2 starter articles, SEO metadata, author card & navigation link
  - [ ] Add Nicolette's own articles as `.md` files in `src/content/journal/` whenever ready
- [x] **Add Legal & Compliance pages** (linked from the footer + POPIA consent checkbox on `/contact/`):
  - [x] **Privacy Policy (POPIA-compliant)** → `/privacy/` (Information Officer: Nicolette Raats, no tracking cookies)
  - [x] **Terms of Service & 48-hour workshop cancellation policy** → `/terms/`
  - [x] **Cosmetic / aromatherapy & non-medical disclaimer** (clarifying 20 years' past physiotherapy experience; not currently practising or registered)
- [ ] **Legal admin follow-ups (before/after launch):**
  - [ ] Drop in **CIPC `(Pty) Ltd` registration number** in `/privacy/` and `/terms/` once registration completes
  - [ ] Register **Nicolette Raats as Information Officer** (free on SA Information Regulator eServices portal) & add short **PAIA Manual** link
  - [x] **Cell/WhatsApp anti-scraping applied** (raw digits removed from all HTML & SEO schema; WhatsApp buttons assemble the link via JS on click)
- [ ] **Add a Markets / In-Person Stockist section** (e.g. on `/`, `/catalog/` or `/contact/`): mention that **limited stock** is available at the **market at Safari Nursery (Lynnwood Road/Street, Pretoria)** — an unmanned display where customers can browse, pay, and collect products on display directly *(confirm exact market/stall name & trading hours before publishing)*

### To-Do List 2: Design & Structure Decisions
- [ ] Confirm **Multi-page vs. One-page layout** *(Recommendation below: keep separate pages)*
- [ ] Confirm **Light background balance** *(Recommendation below: keep Warm Cream `#FFFBF3` & Warm Linen `#F6EFE2`; let us know if you want the dark green hero/banner bands lightened too)*
- [ ] Decide between **Staging Subdomain** (`staging.theoiljar.co.za`) vs. **Direct `public_html`** deploy for launch week

### To-Do List 3: Domains.co.za Hosting & Go-Live
- [ ] Create **`info@theoiljar.co.za`** in cPanel (optional: add a forwarder to Nicolette's personal Gmail)
- [ ] Run **AutoSSL** in cPanel for `theoiljar.co.za` and `www.theoiljar.co.za`
- [ ] Create a scoped **FTP account** (e.g. `deploy@theoiljar.co.za`) pointing to `public_html` (or your staging folder)
- [ ] Add the **4 encrypted GitHub Actions secrets** in GitHub → *Settings → Secrets and variables → Actions*: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_SERVER_DIR`
- [ ] Uncomment the `push: branches: [main]` trigger in `.github/workflows/deploy.yml` and run the first live deploy
- [ ] Test the live site: `https://theoiljar.co.za`, `www.theoiljar.co.za` redirect, `/404.html`, WhatsApp buttons, and `/api/contact.php` email delivery

> **Security reminder:** Never paste cPanel, FTP, or email passwords into chat or save them in Git. Keep them in GitHub Secrets or server-only config files (`config.private.php`).

### To-Do List 4: Future Growth (Post-Launch)
- [ ] Add online checkout / payment gateway (**Payfast** or **Yoco**) when ready
- [ ] Set up a **Google Business Profile** for Pretoria workshops & local searches
- [ ] Add **Instagram / Facebook** links once the accounts are confirmed
- [ ] **Concept to flesh out: Virtual Blending Experience & Futuristic Oil Reel** *(build for the website first, then reuse on a touchscreen at the Safari Nursery market display)*:
  - Combine a **looping 15–30s "what's in your hand" reel** (floating amber bottles, pipettes & golden oil drops converging into a finished blend) with an **interactive Virtual Blending Bar** (pick Perfume, Anointing Oil, or Wellness Blend, tap oils to "drop" into a jar, see the scent/mood profile)
  - **Saved example concept image:** `concepts/perfume-reel-concept.jpg` *(sunlit morning forest, futuristic yet natural, calming, joyful & playful)*
  - **Example storyboard (Perfume — Lavender, Jasmine & Mint):**
    1. Start with the **fresh plant parts** — mint leaf, lavender flower/sprig, and jasmine blossom — floating in golden morning forest light
    2. Each botanical is gently **squeezed/distilled into a glowing essential oil drop** via minimalist glass pipettes
    3. The three drops **converge into a luminous synergy "art" ribbon** (conveying harmony, music & feeling)
    4. The synergy blend joins a **clear carrier oil ribbon** and pours into the finished **amber perfume bottle**
    5. End with a clear call-to-action: *"Love this blend? Book a real workshop or buy the perfume at the market."*
  - Keep visuals cohesive with The Oil Jar's *Botanical Apothecary* palette (Warm Cream / Deep Forest / Golden Oil) with a sleek, modern futuristic touch

---

## 6. Design & Architecture Recommendations (Answers to Your Questions)

### 1. Should the website be one big page or have separate pages?
**Recommendation: Keep the current separate pages (multi-page).**
- With **30 products**, **3+ workshop types**, **Nicolette's About story**, **Dr. Denise's Oilgrow interview**, **Contact**, and **Brand Kit**, putting everything on one page would make it very long and exhausting to scroll on a phone.
- Separate pages help **Google SEO** — people searching for *"essential oil workshops Pretoria"* can land straight on `/workshops/`, while shoppers searching for *"natural skincare Pretoria"* land on `/catalog/`.
- You can send **clean direct links on WhatsApp**, e.g. `theoiljar.co.za/workshops` for party hosts or `theoiljar.co.za/catalog` for product enquiries.
- Your **Home page (`/`)** already acts as the friendly overview that guides visitors into each dedicated page.

### 2. Should there be a light background for the pages?
**Recommendation: Yes — and the site already uses one.**
- Roughly **60% of every page** sits on **Warm Cream (`#FFFBF3`)** and **Warm Linen (`#F6EFE2`)** (matching your official brand guide and physical product labels). This keeps the site feeling natural, airy, warm, and easy to read.
- Deeper greens (**Deep Forest Ink `#083335`** and **Pine Emerald `#2A7050`**) are used sparingly for contrast, buttons, the footer, and trust bars.
- *Optional tweak:* If any dark green header or banner section feels too heavy when you preview it, we can easily lighten it to Warm Cream / Warm Linen with dark forest text for an even brighter, softer look.

### 3. Best way to manage Client Testimonials
When you are ready to collect and add reviews, we recommend setting up a simple Excel-friendly **`catalog/testimonials.csv`** file (just like `catalog/products.csv`) with a `category` column (`general`, `workshop`, or `product`), plus reviewer name, quote, and optional item/workshop name. That way Nicolette can add or swap testimonials in Excel anytime, and the site automatically displays them on `/`, `/workshops/`, and `/catalog/`.
