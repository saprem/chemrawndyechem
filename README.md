# ChemRaw & DyeChemInds Website

A modern website for ChemRaw & DyeChemInds — a supplier of pigments, dyes,
colors, binders, solvents and specialty chemicals — **plus a private back-office**
for tracking orders, sales/purchases and bills.

It has two parts:

- **Public marketing site** (`/`) — product catalog, enquiry cart, WhatsApp
  contact, social links.
- **Private Order & Sell/Purchase Book** (`/admin`) — password-gated ledger with
  interest tracking, Excel export, invoices (billbook), bill scanning, and
  optional cloud sync. Not customer-facing.

## Tech Stack

- **Framework**: Next.js 14 (App Router) · **Language**: TypeScript · **Styling**: Tailwind CSS · **Icons**: Lucide React
- **No extra dependencies**: the spreadsheet export, cloud sync and bill OCR are
  written against built-in browser APIs (and a CDN script for OCR), so there's
  nothing beyond the four packages above to install.

---

## 🚀 Set up on a new laptop

### 1. Prerequisites

- **Node.js 18.17+** (tested on Node 24). Check with `node -v`.
- **npm** (ships with Node) and **git**.

### 2. Clone

```bash
git clone https://github.com/saprem/chemrawndyechem.git
cd chemrawndyechem
```

### 3. Install dependencies

```bash
npm install
```

> **⚠️ If `npm install` fails with `E401 … Sonatype Nexus Repository Manager`:**
> your npm is pointed at a corporate registry whose login has expired. This
> project needs only public packages (`next`, `react`, `react-dom`,
> `lucide-react`, `tailwindcss`), so either:
>
> - refresh your corporate registry auth, **or**
> - install from the public registry just for this project:
>   ```bash
>   npm install --registry https://registry.npmjs.org/
>   ```

### 4. Configure (optional but recommended)

- **Business details** — edit **`lib/siteConfig.ts`** (company name, phone,
  WhatsApp number, email, address, social links, currency, financial-year start,
  default interest rate). This one file drives the whole site.
- **Admin password** — create a **`.env.local`** in the project root:
  ```
  NEXT_PUBLIC_ADMIN_PASSWORD=your-strong-password
  ```
  If omitted, the `/admin` password defaults to `chemraw-admin`. (`.env.local`
  is git-ignored, so it never gets committed.)

### 5. Run it

```bash
npm run dev          # dev server with hot reload
```

Open **http://localhost:3000** for the site, and **http://localhost:3000/admin**
for the back-office.

### 6. Production build

```bash
npm run build        # compile + type-check (run this before deploying)
npm start            # serve the production build
```

---

## Configuration map

| You want to change… | Edit |
|---|---|
| Company name, contact, WhatsApp, social, address | `lib/siteConfig.ts` |
| Currency / financial-year start / default interest | `lib/siteConfig.ts` (bottom) |
| Admin password | `.env.local` → `NEXT_PUBLIC_ADMIN_PASSWORD` |
| Products & specifications | `lib/productsData.ts` |
| Default unit / tax % / bill-number prefix | Admin → Settings → Ledger defaults |
| Colors | `tailwind.config.ts` (`primary` / `accent` / `success`) |

## The `/admin` back-office (quick note)

Password-gated, excluded from search engines, linked from nowhere public. Tabs:
Dashboard, Ledger (with Excel/CSV export), Parties, Billbook (printable
invoices), Scan bill (OCR, beta), Settings. Data lives in your browser
(localStorage) by default, or in **Supabase** if you switch storage in Settings.

👉 Full operator instructions: **`ADMIN_GUIDE.md`**. (Note: the first bill scan
downloads the OCR engine from a CDN, so it needs internet once.)

## Project structure

```
chemrawndyechem/
├── app/
│   ├── admin/              # private back-office route (layout + page)
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx            # public home (wraps the site in EnquiryProvider)
├── components/
│   ├── Navbar / Hero / Business / Values / Products / Customers / Services / Contact / Footer
│   ├── EnquiryProvider.tsx # enquiry-cart state (React context)
│   ├── EnquiryDrawer.tsx    # slide-in enquiry basket
│   ├── WhatsAppButton.tsx   # floating WhatsApp button
│   ├── SocialLinks.tsx      # config-driven social icons
│   └── admin/               # AdminApp, Dashboard, OrdersLedger, Parties,
│                            #   Billbook, ScanBill, Settings, ui, printBill
├── lib/
│   ├── siteConfig.ts        # ← edit business details here
│   ├── productsData.ts      # product catalog
│   ├── types.ts format.ts ledger.ts export.ts xlsx.ts ocr.ts
│   └── store/               # local + Supabase backends + StoreProvider
└── public/                  # static assets
```

## Documentation

| File | What it covers |
|---|---|
| `README.md` | This file — setup, run, build, structure |
| `FEATURES.md` | Full catalog of every feature (public site + admin) |
| `ADMIN_GUIDE.md` | Operator guide for the `/admin` back-office |
| `SETUP.md` | Original project setup notes |
| `DEPLOYMENT.md` | Deploying the site |

## Deployment

Deploys cleanly to **Vercel** (recommended for Next.js), Netlify, or any Node
host. Remember to set **`NEXT_PUBLIC_ADMIN_PASSWORD`** as an environment variable
in your host so the admin gate isn't the default. For a shared/multi-device
admin book, configure Supabase (Admin → Settings).

## License

Copyright © 2024 ChemRaw & DyeChemInds. All rights reserved.
