# Deploying The Oil Jar (`theoiljar.co.za`) to `domains.co.za`

This website is built as a fast, zero-database static site (plus one optional PHP contact handler) so it runs effortlessly on **any** `domains.co.za` cPanel hosting package.

---

## Part 1: One-Time `domains.co.za` cPanel Setup

1. **Log in to your `domains.co.za` dashboard** → open your hosting service → click **Login to cPanel**.
2. **Create your business email address:**
   - Go to **Email** → **Email Accounts** → **Create**.
   - Create `info@theoiljar.co.za` (this matches `contact-handler.php`).
   - *(Optional)* Set up **Forwarders** so a copy of every email to `info@theoiljar.co.za` also lands in Nicolette's everyday Gmail/personal inbox.
3. **Verify free HTTPS (SSL):**
   - Go to **Security** → **SSL/TLS Status**.
   - Select `theoiljar.co.za` and `www.theoiljar.co.za` → click **Run AutoSSL**.
   - Once active, your site will load securely at `https://theoiljar.co.za/`.
4. **Add HTTPS redirect (recommended):**
   - In **Domains** → enable **Force HTTPS Redirect** next to `theoiljar.co.za`.

---

## Part 2: 3 Ways to Publish & Automate Updates

### Option A — Easiest First Upload (Manual, 2 minutes)
1. Zip the **contents** of `the-oil-jar` (so `index.html` sits at the root of the zip, not inside an extra subfolder).
2. In cPanel → **File Manager** → open `public_html`.
3. Click **Upload**, upload the zip, then right-click → **Extract**.
4. Visit `https://theoiljar.co.za/`!

### Option B — Automatic Updates via GitHub Actions (Recommended!)
Every time you or I push a change to GitHub, `.github/workflows/deploy-cpanel.yml` automatically uploads updated files to `domains.co.za` over FTPS — no manual zipping or dragging files.

**How to connect it once:**
1. Create a private GitHub repository and push this folder to `main`.
2. In cPanel → **Files** → **FTP Accounts** → create a dedicated FTP account scoped to `public_html` (e.g., `deploy@theoiljar.co.za`).
3. In your GitHub repo → **Settings** → **Secrets and variables** → **Actions**, add 3 secrets:
   - `FTP_SERVER` → `ftp.theoiljar.co.za` (or your cPanel server hostname)
   - `FTP_USERNAME` → your FTP username (e.g., `deploy@theoiljar.co.za`)
   - `FTP_PASSWORD` → your FTP password
4. Push to `main` — GitHub Actions deploys your site automatically!

> **Note on security:** Never paste your cPanel or FTP passwords into chat. Always store them in GitHub Secrets or your own password manager.

### Option C — cPanel Git™ Version Control
In cPanel → **Files** → **Git™ Version Control**, you can also clone your GitHub repo directly onto the server and click **Update from Remote** / **Deploy HEAD Commit** whenever you want to publish updates.

---

## Part 3: Everyday Updates After Going Live

| What you want to change | Which file to edit |
| :--- | :--- |
| Add/edit products, prices, or ingredients | `data/products.js` |
| Update workshop dates, venues, or prices | `data/workshops.js` |
| Add Nicolette's portrait photo | Save image as `assets/images/nicolette.jpg` and swap the placeholder block in `about.html` |
| Update Dr. Denise's interview quotes | Edit the Q&A text blocks in `mentor.html` |
| Change brand colours or fonts | `css/tokens.css` |
| Download polished SVG / print PNG logos | Open `brand-kit.html` in your browser and click **Download** |

---

## Part 4: Testing Your Contact Form Live
Once uploaded to `public_html` and `info@theoiljar.co.za` is created:
1. Open `https://theoiljar.co.za/contact.html`.
2. Submit a test enquiry.
3. Confirm it arrives in `info@theoiljar.co.za` (check spam once if needed).
4. Notice every product and workshop also includes a direct **WhatsApp (`082 573 2527`)** button as an instant backup!
