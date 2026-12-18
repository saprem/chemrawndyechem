/**
 * ============================================================================
 *  SITE CONFIGURATION  —  EDIT THIS FILE TO MAKE THE SITE YOUR OWN
 * ============================================================================
 *
 *  Every piece of business-specific information (company name, phone numbers,
 *  WhatsApp number, email, address, social links and the admin password) lives
 *  here so you can update it in ONE place without touching any component code.
 *
 *  👉  Replace every value marked with  "CHANGE ME"  with your real details.
 * ============================================================================
 */

export interface SocialLink {
  name: string;
  /** Full URL to your page. Leave empty string "" to hide the icon. */
  url: string;
}

export const siteConfig = {
  /** Shown in the navbar / footer / browser tab. */
  companyName: 'ChemRaw & DyeChemInds',
  shortName: 'ChemRaw',
  subName: '& DyeChemInds',
  tagline: 'Quality Chemicals for Every Industry',
  description:
    'Leading supplier of high-quality pigments, dyes, binders, solvents and specialty chemicals for diverse industrial applications worldwide.',

  /** ------------------------------------------------------------------ */
  /** CONTACT DETAILS                                                     */
  /** ------------------------------------------------------------------ */

  /** Primary phone number, shown and used for click-to-call. */
  phoneDisplay: '+91 12345 67890', // CHANGE ME
  phoneHref: '+911234567890', //      CHANGE ME  (digits only, with country code, no spaces)

  /**
   * WhatsApp number in INTERNATIONAL format, digits only, no "+", no spaces.
   * Example for India: 919876543210  (91 = country code).
   */
  whatsappNumber: '919876543210', // CHANGE ME

  email: 'info@chemrawndyechem.com', // CHANGE ME

  address: {
    line1: '123 Chemical Complex, Industrial Area',
    line2: 'Mumbai, Maharashtra 400001',
    country: 'India',
    /** Used for the "Get Directions" Google Maps link. */
    mapsQuery: '123 Chemical Complex, Industrial Area, Mumbai, Maharashtra 400001, India',
  },

  businessHours: [
    { day: 'Monday – Friday', hours: '9:00 AM – 6:00 PM' },
    { day: 'Saturday', hours: '9:00 AM – 1:00 PM' },
    { day: 'Sunday', hours: 'Closed' },
  ],

  /** ------------------------------------------------------------------ */
  /** SOCIAL MEDIA  —  paste your real page URLs, or "" to hide an icon.  */
  /** ------------------------------------------------------------------ */
  social: {
    facebook: 'https://facebook.com/', //   CHANGE ME or set to ""
    instagram: 'https://instagram.com/', //  CHANGE ME or set to ""
    linkedin: 'https://linkedin.com/', //    CHANGE ME or set to ""
    twitter: 'https://twitter.com/', //      CHANGE ME or set to ""
    youtube: '', //                          add a URL to show, "" hides it
  },

  /** ------------------------------------------------------------------ */
  /** ADMIN AREA                                                          */
  /** ------------------------------------------------------------------ */
  /**
   * Password for the /admin area (order & sell-purchase book).
   *
   * NOTE: this is a lightweight client-side gate suitable for a small
   * internal tool — it keeps the admin screens out of casual view, but it is
   * NOT bank-grade security (anyone technical with the deployed code can read
   * it). For stronger protection, switch the admin storage to "Cloud (Supabase)"
   * in Admin → Settings and use Supabase's real authentication.
   *
   * You can override this without editing code by setting the environment
   * variable NEXT_PUBLIC_ADMIN_PASSWORD in a .env.local file.
   */
  adminPassword: process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'chemraw-admin',

  /** ------------------------------------------------------------------ */
  /** LEDGER DEFAULTS                                                     */
  /** ------------------------------------------------------------------ */
  currency: {
    code: 'INR',
    symbol: '₹',
    /** Locale used for number grouping — en-IN gives 1,50,000 style grouping. */
    locale: 'en-IN',
  },
  /** Default late-payment interest rate, in % PER MONTH, applied to overdue bills. */
  defaultInterestRatePerMonth: 1.5,
  /** Financial year start month (1 = Jan, 4 = April for the Indian FY). */
  financialYearStartMonth: 4,
};

export type SiteConfig = typeof siteConfig;

/** Build a wa.me link with an optional pre-filled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Build a Google Maps directions link for the business address. */
export function mapsLink(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    siteConfig.address.mapsQuery
  )}`;
}
