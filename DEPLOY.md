# Deploying The Oil Jar (`https://theoiljar.co.za`)

This website is built with **Astro** (static HTML/CSS/self-hosted fonts), synced with an **Excel-friendly CSV product spreadsheet** (`catalog/products.csv`), versioned in your **private GitHub repo** (`draats/the-oil-jar-website`), and configured to deploy cleanly to **Domains.co.za** LiteSpeed/cPanel hosting.

---

## 1. Editing Products & Prices in Excel (Easiest Workflow)

Open **`catalog/products.csv`** directly in **Microsoft Excel** (it is saved as UTF-8 with BOM so characters open cleanly).

| Column | What to enter |
| :--- | :--- |
| `id` | Unique short slug (no spaces), e.g. `pimple-precision-roller` |
| `name`, `subtitle` | Display name & italic descriptor (`Pimple Precision`, `Roller`) |
| `category` | Must be one of: `rollers`, `skincare`, `soaps`, `essential-oils` |
| `priceZar` | Plain number in Rand, e.g. `120` or `145.50` (leave blank for *"Enquire for price"*) |
| `priceNote` | Optional custom label overriding `priceZar` (e.g. `R60 (Workshop / Single)`) |
| `inStock` / `featured` | `true` or `false` (`featured=true` shows up to 4 items on the Home page) |
| `image` | Path inside `public/`, e.g. `/assets/images/hero-apothecary.jpg` |

Save as **CSV UTF-8**, commit & push (or ask me to rebuild/push), and Astro validates every row automatically before building.

---

## 2. Canonical Domain: `theoiljar.co.za` (with or without `www`?)

- **Canonical URL:** `https://theoiljar.co.za` (clean, short, no `www`).
- **What happens if someone types `www.theoiljar.co.za`?** Your `public/.htaccess` file automatically redirects **both** `http://` and `www.theoiljar.co.za` straight to **`https://theoiljar.co.za`** in a single 301 hop — so every visitor lands on the exact same secure URL.

---

## 3. Staging Subdomain vs. Direct `public_html`

| Option | Pros | Cons |
| :--- | :--- | :--- |
| **Staging Subdomain** (e.g. `staging.theoiljar.co.za`) | Safe private test link to share with Nicolette & Denise on phones before anyone else sees it; lets you test email & SSL first. | 2 minutes extra one-time cPanel setup to create the subdomain. |
| **Direct to `public_html`** (`theoiljar.co.za`) | Simplest setup — one target, live immediately on the main domain. | Visitors see work-in-progress placeholders until you finish adding photos, prices, and Denise's quotes. |

---

## 4. One-Time Domains.co.za cPanel Setup (Later This Week)

1. Log in to **Domains.co.za** → open **cPanel**.
2. **Email:** Go to **Email Accounts → Create** and create **`info@theoiljar.co.za`** *(optionally add a Forwarder to Nicolette's personal Gmail)*.
3. **Free SSL (HTTPS):** Go to **SSL/TLS Status** → select `theoiljar.co.za` and `www.theoiljar.co.za` → click **Run AutoSSL**.
4. **Scoped FTP Account (for GitHub Actions):** Go to **FTP Accounts** → create `deploy@theoiljar.co.za` pointing to `public_html` (or your staging subdomain folder).

---

## 5. Connecting Automatic GitHub Actions Deployment

1. In GitHub (`draats/the-oil-jar-website`) → **Settings → Secrets and variables → Actions**, add 4 secrets:
   - `FTP_SERVER` → `ftp.theoiljar.co.za` (or your cPanel server hostname)
   - `FTP_USERNAME` → e.g. `deploy@theoiljar.co.za`
   - `FTP_PASSWORD` → your FTP password
   - `FTP_SERVER_DIR` → `./` (when using a dedicated FTP account scoped to `public_html` or staging)
2. Open `.github/workflows/deploy.yml` and uncomment the `push:` lines so every push to `main` builds Astro in the cloud and uploads `dist/` automatically — while keeping `.well-known/` (SSL renewals), `cgi-bin/`, and `api/config.private.php` untouched.

> **Never paste FTP, cPanel, or email passwords into chat or commit them to Git.** Always store them in GitHub Secrets or on the server only.
