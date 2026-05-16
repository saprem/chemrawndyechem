# ChemRaw & DyeChemInds Website

A modern, professional website for ChemRaw & DyeChemInds - a leading manufacturer and supplier of chemical products including pigments, dyes, colors, and specialty chemicals.

## Features

- **Responsive Design**: Fully responsive layout optimized for all devices
- **Modern UI**: Clean, professional design with smooth animations and transitions
- **Product Catalog**: Comprehensive product showcase with detailed specifications
- **Contact Form**: Interactive contact form with validation
- **Industry Focus**: Sections highlighting services, customers, and certifications

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
chemrawndyechem-website/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Business.tsx
│   ├── Values.tsx
│   ├── Products.tsx
│   ├── Customers.tsx
│   ├── Services.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── lib/                   # Utility functions and data
│   └── productsData.ts   # Product catalog data
└── public/               # Static assets
    └── images/           # Image files
```

## Customization

### Colors

The color scheme is defined in `tailwind.config.ts` and includes:
- Primary: Professional blue tones
- Accent: Complementary purple
- Success: Green for positive actions

### Products

Update product data in `lib/productsData.ts` to add/modify products.

### Contact Information

Update contact details in `components/Footer.tsx` and `components/Contact.tsx`.

## Building for Production

```bash
npm run build
npm start
# or
yarn build
yarn start
```

## Deployment

This project can be deployed on:
- Vercel (recommended for Next.js)
- Netlify
- Any Node.js hosting platform

## License

Copyright © 2024 ChemRaw & DyeChemInds. All rights reserved.
