# Admin & Business-Tools Guide

This guide covers everything added on top of the marketing site: the customer
enquiry/contact features and the private **Order & Sell/Purchase Book** at
`/admin`. For deploying the site itself, see `DEPLOYMENT.md`.

> **One file to make it yours:** almost every business detail — company name,
> phone, WhatsApp number, email, address, social links, admin password,
> currency and financial-year start — lives in **`lib/siteConfig.ts`**. Edit the
> values marked `CHANGE ME`, save, and the whole site updates. You do not need
> to touch any component code.

---

## 1. Running it locally

```bash
npm install      # installs dependencies (see note below)
npm run dev      # starts the dev server at http://localhost:3000
npm run build    # production build / type-check before deploying
```

> ⚠️ **Dependencies must be installed first.** `node_modules/` is not committed.
> If `npm install` fails with an authentication / 401 / registry error, your npm
> client is pointed at a private (corporate Nexus) registry whose login has
> expired. Fix the registry auth — or temporarily use the public registry with
> `npm install --registry https://registry.npmjs.org/` — then re-run the build.
> Nothing in this project needs a private registry; it only uses `next`,
> `react`, `react-dom`, `lucide-react` and `tailwindcss`.

The project adds **no new npm packages**. The spreadsheet export, cloud sync and
bill scanning are all written against built-in browser APIs (or a CDN script for
OCR), so there is nothing extra to install.

---

## 2. Customer-facing features (the public site)

| Feature | Where | How to configure |
|---|---|---|
| **Enquiry cart** — visitors add products and send one enquiry | "Add to enquiry" buttons on Products; basket drawer | Automatic; no config |
| **WhatsApp** — floating button + contact-form submit opens WhatsApp pre-filled | bottom-right button, Contact form | `siteConfig.whatsappNumber` (international format, digits only) |
| **Click-to-call / email / directions** | Contact section & Footer | `phoneDisplay`, `phoneHref`, `email`, `address.mapsQuery` |
| **Social icons** | Contact & Footer | `siteConfig.social.*` — paste a URL to show an icon, set `""` to hide it |
| **Business hours** | Contact section | `siteConfig.businessHours` |

The contact form does **not** post to a server — it composes a message and opens
WhatsApp, so you receive enquiries on your phone with zero backend to maintain.

---

## 3. The admin area (`/admin`)

Open **`https://your-site/admin`**. It is excluded from search engines and linked
from nowhere on the public site.

### Password

A lightweight password gate protects the screens. The password comes from:

```
NEXT_PUBLIC_ADMIN_PASSWORD   (set in .env.local)   →   falls back to  "chemraw-admin"
```

Create a `.env.local` file in the project root to override it:

```
NEXT_PUBLIC_ADMIN_PASSWORD=your-strong-password
```

> This is a **convenience gate**, not bank-grade security — the password ships in
> the client bundle, so anyone technical could read it. For real protection,
> switch to **Cloud (Supabase)** storage (below) and rely on Supabase auth, or
> host `/admin` behind your platform's access control (e.g. Vercel password
> protection / an auth proxy).

### Tabs

- **Dashboard** — totals (sales, purchases, receivable, payable, interest),
  what's in transit, and a "needs attention" list of the most overdue bills.
- **Ledger** — the core table. One row per order / sell / purchase. Filter by
  text, type, status, payment status, party, financial year and quarter, then
  **export to Excel (.xlsx) or CSV**. Each row tracks quantity, rate, tax, total,
  outstanding, accrued interest, status, payment status and deadline.
- **Parties** — your customers and suppliers (name, GSTIN, phone, email,
  address). Reused across the ledger and billbook.
- **Billbook** — proper multi-line-item invoices with a **Print** action
  (opens a clean printable invoice using your company header from `siteConfig`).
- **Scan bill (beta)** — photograph a paper bill; on-device OCR reads the text
  and pre-fills a new bill for you to check and save. See §6.
- **Settings** — storage mode, Supabase keys, ledger defaults, backup/restore.

---

## 4. How the money math works

- **Currency:** `siteConfig.currency` (default ₹, `en-IN` grouping → `1,50,000.00`).
- **Total:** `quantity × rate`, plus `tax %`.
- **Outstanding:** total − amount paid (never below 0).
- **Interest on overdue bills:** once a bill passes its **payment deadline**, it
  accrues interest at a **% per month** rate (per-transaction, defaulting to
  `siteConfig.defaultInterestRatePerMonth`, currently **1.5%/month**), pro-rated
  by day on a 30-day month. Fully-paid or cancelled rows accrue nothing.
- **Financial year:** starts in the month set by
  `siteConfig.financialYearStartMonth` (**4 = April**, the Indian FY), so a date
  of 10 May 2025 falls in FY **2025-26**, Q1. Change it to `1` for a
  January-start calendar year.

_Worked example:_ 100 kg × ₹250 + 18% tax = **₹29,500**. If unpaid 60 days past
the deadline at 1.5%/month: interest = 29,500 × 1.5% × 60/30 = **₹885**.

---

## 5. Storage: local vs. cloud (Settings → Storage)

You can run the book two ways — pick in **Admin → Settings**:

1. **This device (localStorage)** — default. Everything stays in the browser on
   the machine you use. Zero setup. Great for a single computer. Use **Backup →
   Export** regularly (§7) so you have a copy.

2. **Cloud (Supabase)** — shared across devices and people. Free tier is plenty
   for this. Setup:
   1. Create a project at [supabase.com](https://supabase.com).
   2. In **Settings → Storage**, choose **Cloud**, and paste your project
      **URL** and **anon public key** (from Supabase → Project Settings → API).
   3. Click **Test connection**.
   4. Copy the **SQL snippet shown on that screen** into the Supabase **SQL
      Editor** and run it once — it creates the tables and row-level-security
      policies the app expects.
   5. Save. New entries now read/write from the cloud.

If cloud is selected but not yet configured, the app **automatically falls back
to local** so you are never blocked.

---

## 6. Scan a bill (beta)

**Settings/Scan bill → take or upload a photo.** The image is downscaled in the
browser and read with on-device OCR (Tesseract, loaded from a CDN the first time
— so the first scan needs internet). It attempts to pull out the **bill number,
date, party name, GSTIN and total**, then hands them to a pre-filled new bill in
the Billbook for you to **review and correct before saving**.

Treat it as a time-saver, not an oracle: OCR on photos of varied bill layouts is
imperfect, so always check the parsed fields. The original photo is attached to
the bill for reference.

---

## 7. Backup & restore

**Settings → Backup.**

- **Export** downloads a single `.json` file with every party, transaction and
  bill. Do this routinely, especially in local-storage mode.
- **Import** merges a backup file back in.
- The **Danger zone → Clear all** wipes local data (double-confirmed). It does
  not touch a Supabase cloud database.

Moving to a new computer: Export on the old one → Import on the new one. Or just
switch both to the same Supabase project.

---

## 8. Where to change things (quick map)

| You want to change… | Edit |
|---|---|
| Company name, contact, WhatsApp, social, address | `lib/siteConfig.ts` |
| Admin password | `.env.local` → `NEXT_PUBLIC_ADMIN_PASSWORD` |
| Currency / FY start / default interest rate | `lib/siteConfig.ts` (bottom) |
| Products & their details | `lib/productsData.ts` |
| Default unit / tax % / bill-number prefix | Admin → Settings → Ledger defaults |
