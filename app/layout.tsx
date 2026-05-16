import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ChemRaw & DyeChemInds - Quality Chemicals for Every Industry',
  description: 'Leading supplier of high-quality pigments, dyes, and specialty chemicals for diverse industrial applications worldwide.',
  keywords: 'chemicals, pigments, dyes, colors, specialty chemicals, textile chemicals, coating chemicals',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
