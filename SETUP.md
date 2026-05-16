# Setup & Installation Guide

## Quick Start

Follow these steps to get your ChemRaw & DyeChemInds website up and running:

### Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Lucide React (for icons)

### Step 2: Run Development Server

```bash
npm run dev
```

The website will be available at: **http://localhost:3000**

### Step 3: View the Website

Open your browser and navigate to `http://localhost:3000` to see your website live!

## Project Overview

### Website Sections

1. **Navigation Bar**
   - Sticky header with company logo
   - Smooth scroll navigation to all sections
   - Mobile-responsive menu
   - "Get Quote" CTA button

2. **Hero Section**
   - Eye-catching headline with gradient text
   - Key statistics (500+ Products, 25+ Years, 1000+ Clients)
   - Call-to-action buttons
   - Animated floating cards

3. **Business Section** (`#company`)
   - Manufacturing excellence
   - Global distribution network
   - Technical support
   - Custom solutions
   - Company statistics

4. **Values Section** (`#about`)
   - Core company values with icons
   - Quality, Sustainability, Innovation, Integrity, Customer Focus, Collaboration
   - Vision statement

5. **Products Catalog** (`#products`)
   - **Pigments**: Titanium Dioxide, Iron Oxide, Chrome Pigments
   - **Dyes**: Reactive, Disperse, Acid, Vat Dyes
   - **Colors**: Masterbatch, Food Grade, Cosmetic Colors
   - **Specialty Chemicals**: Optical Brighteners, Textile Auxiliaries, Coating Additives
   - Filterable categories
   - Detailed product modal with specifications

6. **Customers Section** (`#customers`)
   - Industries served (Textile, Paint, Plastics, Construction, Food, Manufacturing)
   - Client testimonials
   - Trust metrics

7. **Services Section** (`#services`)
   - Custom formulation
   - Quality testing
   - Logistics & supply chain
   - Technical support
   - Regulatory compliance
   - Training programs

8. **Compliances** (`#compliances`)
   - Certifications: ISO 9001, ISO 14001, REACH, FDA, GMP, OEKO-TEX, KOSHER, HALAL

9. **Contact Form** (`#contact`)
   - Full contact information
   - Validated form with:
     - Name, Email, Phone (required)
     - Company name
     - Product interest dropdown
     - Message textarea
   - Business hours
   - Success confirmation

10. **Footer**
    - Company information
    - Quick links
    - Multiple office locations
    - Social media links (Facebook, Twitter, LinkedIn, Instagram)
    - Privacy policy links

## Color Theme

The website uses a professional chemical industry color scheme:

- **Primary Colors**: Professional blues (#0056e0 - #003480)
- **Accent Colors**: Complementary purples (#c7118d - #6f094f)
- **Success Colors**: Green tones for sustainability messaging
- **Neutral Base**: Clean whites with dark gray text for readability

## Customization Guide

### Update Company Information

1. **Logo**: Replace the "C" placeholder in `components/Navbar.tsx` and `components/Footer.tsx`
2. **Contact Details**: Update in `components/Footer.tsx` and `components/Contact.tsx`
3. **Locations**: Modify the locations array in `components/Footer.tsx`

### Add/Modify Products

Edit `lib/productsData.ts`:

```typescript
{
  id: 'your-product-id',
  name: 'Product Name',
  description: 'Product description',
  image: '/images/products/your-image.jpg',
  specifications: {
    'Spec Name': 'Value',
  },
  applications: ['App 1', 'App 2'],
}
```

### Update Colors

Modify `tailwind.config.ts` to change the color scheme:

```typescript
colors: {
  primary: { ... },
  accent: { ... },
  success: { ... },
}
```

### Add Real Images

1. Place product images in `public/images/products/`
2. Update image paths in `lib/productsData.ts`
3. Add company logos, certifications, etc. in `public/images/`

## Building for Production

### Create Production Build

```bash
npm run build
```

### Test Production Build Locally

```bash
npm start
```

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy automatically!

## Technical Features

✅ **Responsive Design**: Works on desktop, tablet, and mobile
✅ **SEO Optimized**: Meta tags and semantic HTML
✅ **Fast Performance**: Next.js optimization
✅ **Smooth Animations**: Tailwind transitions
✅ **Form Validation**: Client-side validation with error messages
✅ **Accessible**: Proper ARIA labels and semantic structure
✅ **Type Safety**: Full TypeScript implementation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Need Help?

The codebase is well-organized and commented. Each component is self-contained and easy to understand.

### File Structure

```
├── app/                    # Next.js App Router
├── components/            # Reusable React components
├── lib/                   # Data and utilities
├── public/               # Static assets (add images here)
└── Configuration files
```

## Next Steps

1. ✅ Install dependencies
2. ✅ Run development server
3. 🔄 Add real product images to `public/images/`
4. 🔄 Update contact information
5. 🔄 Customize company details
6. 🔄 Test the contact form
7. 🔄 Build and deploy

Enjoy your new professional chemical industry website! 🎉
