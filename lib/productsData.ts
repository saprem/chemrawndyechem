export interface ProductSubItem {
  id: string;
  name: string;
  description: string;
  image: string;
  specifications?: {
    [key: string]: string;
  };
  applications?: string[];
}

export interface ProductCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  items: ProductSubItem[];
}

export const productsData: ProductCategory[] = [
  {
    id: 'pigments',
    name: 'Pigments',
    description: 'High-quality inorganic and organic pigments for various industrial applications',
    icon: '🎨',
    items: [
      {
        id: 'titanium-dioxide',
        name: 'Titanium Dioxide',
        description: 'Premium white pigment with excellent opacity and brightness for coatings, plastics, and paper applications',
        image: '/images/products/titanium-dioxide.jpg',
        specifications: {
          'Chemical Formula': 'TiO₂',
          'Purity': '≥98%',
          'Particle Size': '0.2-0.3 μm',
          'Brightness': '≥97%',
        },
        applications: ['Paints & Coatings', 'Plastics', 'Paper', 'Cosmetics'],
      },
      {
        id: 'iron-oxide',
        name: 'Iron Oxide Pigments',
        description: 'Durable and weather-resistant pigments available in red, yellow, and black variants',
        image: '/images/products/iron-oxide.jpg',
        specifications: {
          'Chemical Formula': 'Fe₂O₃ / Fe₃O₄',
          'Color Range': 'Red, Yellow, Black',
          'Oil Absorption': '15-25%',
          'pH Value': '5-7',
        },
        applications: ['Construction Materials', 'Coatings', 'Ceramics', 'Rubber'],
      },
      {
        id: 'chrome-pigments',
        name: 'Chrome Pigments',
        description: 'Brilliant color pigments offering excellent heat stability and chemical resistance',
        image: '/images/products/chrome-pigments.jpg',
        specifications: {
          'Color Strength': 'High',
          'Heat Stability': 'Up to 300°C',
          'Lightfastness': '7-8 (Blue Wool Scale)',
        },
        applications: ['Industrial Coatings', 'Plastics', 'Printing Inks'],
      },
    ],
  },
  {
    id: 'dyes',
    name: 'Dyes',
    description: 'Comprehensive range of synthetic dyes for textile, leather, and paper industries',
    icon: '🌈',
    items: [
      {
        id: 'reactive-dyes',
        name: 'Reactive Dyes',
        description: 'High-performance dyes that form covalent bonds with fiber molecules, ensuring excellent wash fastness',
        image: '/images/products/reactive-dyes.jpg',
        specifications: {
          'Type': 'Reactive',
          'Substrate': 'Cotton, Viscose, Linen',
          'Wash Fastness': '4-5 grade',
          'Light Fastness': '5-7 grade',
        },
        applications: ['Textile Dyeing', 'Fabric Printing', 'Cotton Processing'],
      },
      {
        id: 'disperse-dyes',
        name: 'Disperse Dyes',
        description: 'Specially formulated for polyester and synthetic fibers with outstanding color brilliance',
        image: '/images/products/disperse-dyes.jpg',
        specifications: {
          'Type': 'Disperse',
          'Substrate': 'Polyester, Acetate, Nylon',
          'Sublimation Fastness': '4-5 grade',
          'Dispersion Stability': 'Excellent',
        },
        applications: ['Polyester Dyeing', 'Transfer Printing', 'Synthetic Textiles'],
      },
      {
        id: 'acid-dyes',
        name: 'Acid Dyes',
        description: 'Water-soluble anionic dyes ideal for protein fibers and nylon with vibrant shades',
        image: '/images/products/acid-dyes.jpg',
        specifications: {
          'Type': 'Acid',
          'Substrate': 'Wool, Silk, Nylon, Leather',
          'pH Range': '2-6',
          'Solubility': 'Excellent',
        },
        applications: ['Wool Dyeing', 'Silk Processing', 'Leather Dyeing', 'Paper Coloring'],
      },
      {
        id: 'vat-dyes',
        name: 'Vat Dyes',
        description: 'Superior fastness properties dyes for high-quality textile applications',
        image: '/images/products/vat-dyes.jpg',
        specifications: {
          'Type': 'Vat',
          'Substrate': 'Cotton, Viscose',
          'Wash Fastness': '5 grade',
          'Light Fastness': '7-8 grade',
        },
        applications: ['Premium Textiles', 'Denim', 'Industrial Fabrics'],
      },
    ],
  },
  {
    id: 'colors',
    name: 'Colors',
    description: 'Specialty color formulations for diverse industrial and commercial applications',
    icon: '🎭',
    items: [
      {
        id: 'masterbatch',
        name: 'Color Masterbatch',
        description: 'Concentrated color additives for plastic processing with consistent dispersion',
        image: '/images/products/masterbatch.jpg',
        specifications: {
          'Carrier': 'PE, PP, PS, ABS',
          'Pigment Loading': '40-60%',
          'Dispersion': 'Excellent',
          'Thermal Stability': 'Up to 280°C',
        },
        applications: ['Plastic Injection Molding', 'Extrusion', 'Blow Molding', 'Film Production'],
      },
      {
        id: 'food-colors',
        name: 'Food Grade Colors',
        description: 'FDA-approved synthetic and natural food colorants for food and beverage industries',
        image: '/images/products/food-colors.jpg',
        specifications: {
          'Certification': 'FDA, EU Approved',
          'Form': 'Powder, Liquid',
          'Solubility': 'Water/Oil Soluble',
          'Stability': 'Heat & Light Stable',
        },
        applications: ['Beverages', 'Confectionery', 'Bakery', 'Dairy Products'],
      },
      {
        id: 'cosmetic-colors',
        name: 'Cosmetic Colors',
        description: 'Safe and certified colorants for cosmetics and personal care products',
        image: '/images/products/cosmetic-colors.jpg',
        specifications: {
          'Compliance': 'FDA, EU Cosmetic Regulations',
          'Type': 'Lakes, Pigments, Dyes',
          'Purity': 'Cosmetic Grade',
        },
        applications: ['Makeup', 'Hair Care', 'Skincare', 'Personal Care'],
      },
    ],
  },
  {
    id: 'specialty-chemicals',
    name: 'Specialty Chemicals',
    description: 'Advanced chemical solutions for specific industrial requirements',
    icon: '⚗️',
    items: [
      {
        id: 'optical-brighteners',
        name: 'Optical Brighteners',
        description: 'Fluorescent whitening agents for textiles, paper, and detergents',
        image: '/images/products/optical-brighteners.jpg',
        specifications: {
          'Type': 'Fluorescent Whitening Agent',
          'Max Absorption': '340-370 nm',
          'Whiteness Increase': '15-30%',
        },
        applications: ['Textile Finishing', 'Paper Industry', 'Detergents', 'Plastics'],
      },
      {
        id: 'textile-auxiliaries',
        name: 'Textile Auxiliaries',
        description: 'Comprehensive range of processing chemicals for textile manufacturing',
        image: '/images/products/textile-auxiliaries.jpg',
        specifications: {
          'Categories': 'Softeners, Binders, Thickeners',
          'Form': 'Liquid, Powder',
          'Biodegradability': 'Eco-friendly Options Available',
        },
        applications: ['Pre-treatment', 'Dyeing', 'Printing', 'Finishing'],
      },
      {
        id: 'coating-additives',
        name: 'Coating Additives',
        description: 'Performance-enhancing additives for paint and coating formulations',
        image: '/images/products/coating-additives.jpg',
        specifications: {
          'Types': 'Dispersants, Defoamers, Rheology Modifiers',
          'Compatibility': 'Water-based & Solvent-based',
        },
        applications: ['Architectural Coatings', 'Industrial Paints', 'Automotive Coatings'],
      },
    ],
  },
];
