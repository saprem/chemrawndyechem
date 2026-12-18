/**
 * Product catalogue.
 *
 * NOTE FOR THE OWNER: the technical values below (CAS numbers, HSN codes,
 * specifications, packaging) are INDICATIVE examples to make the catalogue look
 * complete. Please verify every figure against your actual product
 * specifications / COA and your GST HSN classification before quoting or
 * invoicing. Everything here is plain data — edit freely.
 */

export interface ProductSafety {
  handling?: string;
  storage?: string;
  shelfLife?: string;
  hazard?: string;
}

export interface ProductSubItem {
  id: string;
  name: string;
  fullName?: string;
  synonyms?: string[];
  description: string;
  image: string;
  casNumber?: string;
  hsnCode?: string;
  grades?: string[];
  appearance?: string;
  packaging?: string[];
  specifications?: { [key: string]: string };
  keyFeatures?: string[];
  applications?: string[];
  industries?: string[];
  safety?: ProductSafety;
  moq?: string;
  priceNote?: string;
  coa?: boolean;
  tags?: string[];
}

export interface ProductCategory {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  items: ProductSubItem[];
}

export const productsData: ProductCategory[] = [
  {
    id: 'pigments',
    name: 'Pigments',
    tagline: 'Colour that lasts',
    description:
      'High-performance inorganic and organic pigments engineered for opacity, tinting strength and weather resistance across coatings, plastics, inks and construction.',
    icon: '🎨',
    items: [
      {
        id: 'titanium-dioxide',
        name: 'Titanium Dioxide',
        fullName: 'Titanium Dioxide (Rutile / Anatase)',
        synonyms: ['TiO₂', 'Titanium White', 'Pigment White 6'],
        description:
          'Premium white pigment delivering outstanding opacity, brightness and UV durability. The industry benchmark for whiteness in paints, plastics, paper and inks.',
        image: '/images/products/titanium-dioxide.jpg',
        casNumber: '13463-67-7',
        hsnCode: '3206 11 10',
        grades: ['Rutile (coatings)', 'Anatase (paper/rubber)', 'Masterbatch grade'],
        appearance: 'Fine white powder',
        packaging: ['25 kg laminated bags', '1000 kg jumbo bags'],
        specifications: {
          'Chemical Formula': 'TiO₂',
          'TiO₂ Content': '≥ 93% (rutile)',
          Purity: '≥ 98%',
          'Particle Size': '0.2–0.3 μm',
          Brightness: '≥ 97%',
          'Oil Absorption': '18–22 g/100g',
        },
        keyFeatures: [
          'Exceptional hiding power and whiteness',
          'Excellent light & weather fastness',
          'Surface-treated for easy dispersion',
        ],
        applications: ['Paints & Coatings', 'Plastics', 'Paper', 'Printing Inks', 'Cosmetics'],
        industries: ['Paint & Coatings', 'Plastics', 'Paper'],
        safety: {
          handling: 'Avoid dust inhalation; use a dust mask when handling large quantities.',
          storage: 'Store in a cool, dry place away from moisture.',
          shelfLife: '24 months in sealed packaging',
          hazard: 'Non-hazardous for transport',
        },
        moq: '25 kg',
        priceNote: 'Price on request — varies with grade and quantity',
        coa: true,
        tags: ['white', 'opacifier', 'bestseller'],
      },
      {
        id: 'iron-oxide',
        name: 'Iron Oxide Pigments',
        fullName: 'Synthetic Iron Oxide (Red / Yellow / Black)',
        synonyms: ['Fe₂O₃', 'Pigment Red 101', 'Pigment Yellow 42', 'Pigment Black 11'],
        description:
          'Durable, weather-resistant inorganic pigments in a full range of earthy reds, yellows, browns and blacks — ideal for construction, coatings and ceramics.',
        image: '/images/products/iron-oxide.jpg',
        casNumber: '1309-37-1 (red)',
        hsnCode: '3206 49 00',
        grades: ['Red 110/130/190', 'Yellow 313/920', 'Black 318', 'Brown 610'],
        appearance: 'Fine coloured powder',
        packaging: ['25 kg bags', '1000 kg jumbo bags'],
        specifications: {
          'Chemical Formula': 'Fe₂O₃ / FeOOH / Fe₃O₄',
          'Colour Range': 'Red, Yellow, Black, Brown',
          'Oil Absorption': '15–25 g/100g',
          'pH Value': '5–7',
          'Water Soluble Salts': '≤ 0.3%',
        },
        keyFeatures: ['Excellent lightfastness', 'Alkali & weather resistant', 'Economical tinting strength'],
        applications: ['Concrete & Cement', 'Paints & Coatings', 'Ceramics', 'Rubber', 'Paver Blocks'],
        industries: ['Construction', 'Paint & Coatings', 'Ceramics'],
        safety: {
          handling: 'Standard dust precautions.',
          storage: 'Keep dry; protect from contamination.',
          shelfLife: '36 months',
          hazard: 'Non-hazardous',
        },
        moq: '25 kg',
        coa: true,
        tags: ['red', 'yellow', 'black', 'construction'],
      },
      {
        id: 'phthalocyanine',
        name: 'Phthalocyanine Blue & Green',
        fullName: 'Copper Phthalocyanine Pigments',
        synonyms: ['Phthalo Blue 15:3', 'Phthalo Green 7', 'Pigment Blue 15', 'Pigment Green 7'],
        description:
          'Brilliant, high-strength organic pigments offering clean blue and green shades with superb fastness — a modern, non-toxic alternative to heavy-metal pigments.',
        image: '/images/products/phthalocyanine.jpg',
        casNumber: '147-14-8 (Blue 15:3)',
        hsnCode: '3204 17 00',
        grades: ['Blue 15:0', 'Blue 15:1', 'Blue 15:3', 'Green 7', 'Green 36'],
        appearance: 'Fine blue / green powder',
        packaging: ['25 kg boxes', '20 kg fibre drums'],
        specifications: {
          'Colour Index': 'PB 15:3 / PG 7',
          'Heat Stability': 'Up to 300°C',
          Lightfastness: '7–8 (Blue Wool)',
          'Tinting Strength': 'Very high',
        },
        keyFeatures: ['Exceptional colour strength', 'Excellent chemical resistance', 'Heavy-metal free'],
        applications: ['Printing Inks', 'Plastics', 'Paints', 'Textile Printing'],
        industries: ['Printing Inks', 'Plastics', 'Paint & Coatings'],
        safety: {
          storage: 'Cool, dry, away from direct sunlight.',
          shelfLife: '36 months',
          hazard: 'Non-hazardous',
        },
        moq: '25 kg',
        coa: true,
        tags: ['blue', 'green', 'organic'],
      },
      {
        id: 'ultramarine-blue',
        name: 'Ultramarine Blue',
        fullName: 'Ultramarine Blue (Pigment Blue 29)',
        synonyms: ['Pigment Blue 29', 'Lapis-type blue'],
        description:
          'A reddish-blue inorganic pigment prized for its clean shade and whitening effect — widely used in plastics, detergents, paints and whitening of paper.',
        image: '/images/products/ultramarine-blue.jpg',
        casNumber: '57455-37-5',
        hsnCode: '3206 41 00',
        appearance: 'Bright blue powder',
        packaging: ['25 kg bags'],
        specifications: {
          'Colour Index': 'PB 29',
          'Heat Stability': 'Up to 350°C',
          'pH Value': '7–9',
        },
        keyFeatures: ['Clean reddish-blue shade', 'Non-toxic', 'Good heat stability'],
        applications: ['Plastics', 'Detergents', 'Paints', 'Paper', 'Rubber'],
        industries: ['Plastics', 'Detergents', 'Paint & Coatings'],
        safety: { shelfLife: '36 months', hazard: 'Non-hazardous' },
        moq: '25 kg',
        coa: true,
        tags: ['blue', 'inorganic'],
      },
    ],
  },
  {
    id: 'dyes',
    name: 'Dyes',
    tagline: 'Vivid, fast, consistent',
    description:
      'A comprehensive range of synthetic dyes for textile, leather and paper — reactive, disperse, acid, direct and vat classes with reliable batch-to-batch consistency.',
    icon: '🌈',
    items: [
      {
        id: 'reactive-dyes',
        name: 'Reactive Dyes',
        fullName: 'Cold / Hot Brand Reactive Dyes',
        synonyms: ['Reactive Black 5', 'Reactive Blue 19', 'Remazol-type'],
        description:
          'High-performance dyes that form covalent bonds with cellulosic fibres, delivering brilliant shades with excellent wash and rubbing fastness.',
        image: '/images/products/reactive-dyes.jpg',
        casNumber: '17095-24-8 (Black 5)',
        hsnCode: '3204 16 00',
        grades: ['Cold brand (ME)', 'Hot brand (H/HE)', 'Vinyl sulphone'],
        appearance: 'Free-flowing coloured powder / granules',
        packaging: ['25 kg fibre drums', '50 kg drums'],
        specifications: {
          Type: 'Reactive',
          Substrate: 'Cotton, Viscose, Linen',
          'Wash Fastness': '4–5 grade',
          'Light Fastness': '5–7 grade',
          Solubility: '80–100 g/L',
        },
        keyFeatures: ['Brilliant bright shades', 'High fixation efficiency', 'Excellent wet fastness'],
        applications: ['Textile Dyeing', 'Fabric Printing', 'Cotton Processing'],
        industries: ['Textile'],
        safety: {
          handling: 'Avoid inhaling dust; wear gloves.',
          storage: 'Cool, dry; keep sealed to avoid moisture pickup.',
          shelfLife: '24 months',
        },
        moq: '25 kg',
        coa: true,
        tags: ['cotton', 'textile'],
      },
      {
        id: 'disperse-dyes',
        name: 'Disperse Dyes',
        fullName: 'Disperse Dyes for Polyester',
        synonyms: ['Disperse Blue 79', 'Disperse Red 167'],
        description:
          'Finely milled dyes engineered for polyester and synthetic fibres, offering outstanding colour brilliance and sublimation fastness.',
        image: '/images/products/disperse-dyes.jpg',
        hsnCode: '3204 11 00',
        grades: ['Low energy', 'Medium energy', 'High energy'],
        appearance: 'Fine coloured powder / liquid',
        packaging: ['25 kg drums', '250 kg liquid barrels'],
        specifications: {
          Type: 'Disperse',
          Substrate: 'Polyester, Acetate, Nylon',
          'Sublimation Fastness': '4–5 grade',
          'Dispersion Stability': 'Excellent',
        },
        keyFeatures: ['Bright, deep shades', 'Good build-up', 'Consistent particle size'],
        applications: ['Polyester Dyeing', 'Transfer Printing', 'Synthetic Textiles'],
        industries: ['Textile'],
        safety: { storage: 'Cool, dry place.', shelfLife: '24 months' },
        moq: '25 kg',
        coa: true,
        tags: ['polyester', 'textile'],
      },
      {
        id: 'acid-dyes',
        name: 'Acid Dyes',
        fullName: 'Acid Dyes for Protein Fibres & Nylon',
        description:
          'Water-soluble anionic dyes ideal for wool, silk, nylon and leather — producing vibrant, even shades across a wide pH range.',
        image: '/images/products/acid-dyes.jpg',
        hsnCode: '3204 12 00',
        appearance: 'Soluble coloured powder',
        packaging: ['25 kg drums'],
        specifications: {
          Type: 'Acid',
          Substrate: 'Wool, Silk, Nylon, Leather',
          'pH Range': '2–6',
          Solubility: 'Excellent',
        },
        keyFeatures: ['Vibrant shades', 'Level dyeing', 'Good leather penetration'],
        applications: ['Wool Dyeing', 'Silk Processing', 'Leather Dyeing', 'Paper Colouring', 'Inkjet Inks'],
        industries: ['Textile', 'Leather', 'Paper'],
        safety: { storage: 'Cool, dry place.', shelfLife: '24 months' },
        moq: '25 kg',
        coa: true,
        tags: ['wool', 'silk', 'leather'],
      },
      {
        id: 'direct-dyes',
        name: 'Direct Dyes',
        fullName: 'Direct Dyes for Cellulose',
        description:
          'Economical, easy-to-apply dyes for cotton, paper and viscose where a simple, cost-effective dyeing process is required.',
        image: '/images/products/direct-dyes.jpg',
        hsnCode: '3204 14 00',
        appearance: 'Coloured powder',
        packaging: ['25 kg drums', '50 kg bags'],
        specifications: {
          Type: 'Direct',
          Substrate: 'Cotton, Paper, Viscose',
          'Light Fastness': '3–5 grade',
        },
        keyFeatures: ['Simple application', 'Wide shade range', 'Cost effective'],
        applications: ['Paper Dyeing', 'Cotton Dyeing', 'Leather'],
        industries: ['Paper', 'Textile', 'Leather'],
        safety: { storage: 'Cool, dry place.', shelfLife: '24 months' },
        moq: '25 kg',
        coa: true,
        tags: ['cotton', 'paper'],
      },
      {
        id: 'vat-dyes',
        name: 'Vat Dyes',
        fullName: 'Vat Dyes for Premium Textiles',
        description:
          'Superior-fastness dyes for high-quality and workwear textiles, delivering outstanding wash and light fastness, including classic indigo for denim.',
        image: '/images/products/vat-dyes.jpg',
        hsnCode: '3204 15 00',
        appearance: 'Paste / powder',
        packaging: ['25 kg drums'],
        specifications: {
          Type: 'Vat',
          Substrate: 'Cotton, Viscose',
          'Wash Fastness': '5 grade',
          'Light Fastness': '7–8 grade',
        },
        keyFeatures: ['Best-in-class fastness', 'Ideal for denim & workwear', 'Durable shades'],
        applications: ['Premium Textiles', 'Denim', 'Industrial Fabrics'],
        industries: ['Textile'],
        safety: { storage: 'Cool, dry place.', shelfLife: '24 months' },
        moq: '25 kg',
        coa: true,
        tags: ['denim', 'premium'],
      },
    ],
  },
  {
    id: 'colors',
    name: 'Colors',
    tagline: 'Formulated for your process',
    description:
      'Ready-to-use colour formulations — masterbatches, food & cosmetic colours and pigment pastes — engineered for consistent dispersion in your specific process.',
    icon: '🎭',
    items: [
      {
        id: 'masterbatch',
        name: 'Colour Masterbatch',
        fullName: 'Colour & Additive Masterbatch',
        description:
          'Concentrated colour pellets for plastic processing with consistent dispersion, dosing accuracy and carrier compatibility across polymers.',
        image: '/images/products/masterbatch.jpg',
        hsnCode: '3206 19 00',
        grades: ['PE carrier', 'PP carrier', 'PS/ABS carrier', 'Universal'],
        appearance: 'Coloured granules',
        packaging: ['25 kg bags'],
        specifications: {
          Carrier: 'PE, PP, PS, ABS',
          'Pigment Loading': '40–60%',
          Dispersion: 'Excellent',
          'Thermal Stability': 'Up to 280°C',
        },
        keyFeatures: ['Accurate dosing', 'No dusting', 'Custom shade matching'],
        applications: ['Injection Moulding', 'Extrusion', 'Blow Moulding', 'Film Production'],
        industries: ['Plastics'],
        safety: { storage: 'Dry storage.', shelfLife: '24 months' },
        moq: '25 kg',
        coa: true,
        tags: ['plastics', 'custom'],
      },
      {
        id: 'food-colors',
        name: 'Food Grade Colours',
        fullName: 'Synthetic & Natural Food Colours',
        description:
          'FDA/EU-compliant synthetic and natural colourants for food and beverage, available as water- or oil-soluble powders, liquids and lakes.',
        image: '/images/products/food-colors.jpg',
        hsnCode: '3204 90 00',
        grades: ['Dyes', 'Lakes', 'Natural extracts'],
        appearance: 'Powder / liquid',
        packaging: ['1 kg', '5 kg', '25 kg food-grade packs'],
        specifications: {
          Certification: 'FSSAI / FDA / EU approved grades',
          Form: 'Powder, Liquid, Lake',
          Solubility: 'Water / Oil soluble',
          Stability: 'Heat & light stable options',
        },
        keyFeatures: ['Food-safe certified grades', 'Batch traceability', 'Custom shades'],
        applications: ['Beverages', 'Confectionery', 'Bakery', 'Dairy'],
        industries: ['Food & Beverage'],
        safety: {
          handling: 'Food-grade handling practices; keep contamination-free.',
          storage: 'Cool, dry, hygienic storage.',
          shelfLife: '24 months',
        },
        moq: '1 kg',
        coa: true,
        tags: ['food', 'certified'],
      },
      {
        id: 'cosmetic-colors',
        name: 'Cosmetic Colours',
        fullName: 'Cosmetic-Grade Colourants',
        description:
          'Safe, certified colourants for cosmetics and personal care — lakes, pigments and dyes meeting cosmetic regulatory requirements.',
        image: '/images/products/cosmetic-colors.jpg',
        hsnCode: '3204 90 00',
        appearance: 'Powder',
        packaging: ['1 kg', '5 kg'],
        specifications: {
          Compliance: 'FDA / EU Cosmetic regulations',
          Type: 'Lakes, Pigments, Dyes',
          Purity: 'Cosmetic grade',
        },
        keyFeatures: ['Skin-safe grades', 'Regulatory documentation', 'Fine particle size'],
        applications: ['Makeup', 'Hair Care', 'Skincare', 'Personal Care'],
        industries: ['Cosmetics'],
        safety: { storage: 'Cool, dry, hygienic.', shelfLife: '24 months' },
        moq: '1 kg',
        coa: true,
        tags: ['cosmetic', 'certified'],
      },
    ],
  },
  {
    id: 'solvents',
    name: 'Solvents',
    tagline: 'Purity you can rely on',
    description:
      'Industrial and technical-grade solvents for coatings, inks, adhesives, pharma and cleaning — supplied with consistent purity and full documentation.',
    icon: '🧪',
    items: [
      {
        id: 'acetone',
        name: 'Acetone',
        fullName: 'Acetone (Propan-2-one)',
        synonyms: ['Dimethyl ketone', 'Propanone'],
        description:
          'Fast-evaporating, versatile solvent widely used in coatings, cleaning, adhesives and as a chemical intermediate.',
        image: '/images/products/acetone.jpg',
        casNumber: '67-64-1',
        hsnCode: '2914 11 00',
        grades: ['Technical', 'LR', 'Pharma'],
        appearance: 'Colourless volatile liquid',
        packaging: ['160 kg drums', 'Bulk tanker'],
        specifications: {
          'Chemical Formula': 'C₃H₆O',
          Purity: '≥ 99.5%',
          'Boiling Point': '56°C',
          'Water Content': '≤ 0.3%',
        },
        keyFeatures: ['High purity', 'Fast evaporation', 'Excellent miscibility'],
        applications: ['Paints & Coatings', 'Adhesives', 'Cleaning', 'Pharma Intermediate'],
        industries: ['Paint & Coatings', 'Pharma', 'Adhesives'],
        safety: {
          handling: 'Highly flammable — keep away from ignition sources; ensure ventilation.',
          storage: 'Store in cool, well-ventilated area in approved containers.',
          shelfLife: '24 months',
          hazard: 'Flammable liquid (UN 1090)',
        },
        moq: '160 kg drum',
        coa: true,
        tags: ['flammable', 'solvent'],
      },
      {
        id: 'toluene',
        name: 'Toluene',
        fullName: 'Toluene (Methylbenzene)',
        synonyms: ['Toluol', 'Methylbenzene'],
        description:
          'Aromatic hydrocarbon solvent for paints, thinners, inks, adhesives and as a key chemical intermediate.',
        image: '/images/products/toluene.jpg',
        casNumber: '108-88-3',
        hsnCode: '2902 30 00',
        grades: ['Industrial', 'Nitration'],
        appearance: 'Colourless liquid, characteristic odour',
        packaging: ['180 kg drums', 'Bulk tanker'],
        specifications: {
          'Chemical Formula': 'C₇H₈',
          Purity: '≥ 99%',
          'Boiling Point': '110.6°C',
        },
        keyFeatures: ['Strong solvency', 'Consistent purity', 'Reliable supply'],
        applications: ['Thinners', 'Paints & Coatings', 'Printing Inks', 'Adhesives'],
        industries: ['Paint & Coatings', 'Printing Inks', 'Adhesives'],
        safety: {
          handling: 'Flammable and harmful by inhalation — use PPE and ventilation.',
          storage: 'Cool, ventilated, away from oxidisers and ignition.',
          shelfLife: '24 months',
          hazard: 'Flammable liquid (UN 1294)',
        },
        moq: '180 kg drum',
        coa: true,
        tags: ['flammable', 'aromatic'],
      },
      {
        id: 'ipa',
        name: 'Isopropyl Alcohol (IPA)',
        fullName: 'Isopropyl Alcohol / Propan-2-ol',
        synonyms: ['IPA', '2-Propanol', 'Isopropanol'],
        description:
          'Multipurpose alcohol solvent for cleaning, disinfection, printing and pharmaceutical applications.',
        image: '/images/products/ipa.jpg',
        casNumber: '67-63-0',
        hsnCode: '2905 12 00',
        grades: ['Technical', 'IP/BP Pharma'],
        appearance: 'Colourless liquid',
        packaging: ['160 kg drums', 'Bulk tanker'],
        specifications: {
          'Chemical Formula': 'C₃H₈O',
          Purity: '≥ 99.7%',
          'Water Content': '≤ 0.2%',
        },
        keyFeatures: ['High purity', 'Low water content', 'Pharma grades available'],
        applications: ['Cleaning & Sanitisation', 'Printing', 'Pharma', 'Electronics'],
        industries: ['Pharma', 'Printing Inks', 'Electronics'],
        safety: {
          handling: 'Flammable — avoid ignition sources.',
          storage: 'Cool, ventilated storage.',
          shelfLife: '24 months',
          hazard: 'Flammable liquid (UN 1219)',
        },
        moq: '160 kg drum',
        coa: true,
        tags: ['flammable', 'alcohol'],
      },
      {
        id: 'ethyl-acetate',
        name: 'Ethyl Acetate',
        fullName: 'Ethyl Acetate',
        synonyms: ['Acetic acid ethyl ester', 'EA'],
        description:
          'Mild, pleasant-smelling ester solvent used extensively in flexible packaging inks, adhesives and coatings.',
        image: '/images/products/ethyl-acetate.jpg',
        casNumber: '141-78-6',
        hsnCode: '2915 31 00',
        appearance: 'Colourless liquid, fruity odour',
        packaging: ['180 kg drums', 'Bulk tanker'],
        specifications: {
          'Chemical Formula': 'C₄H₈O₂',
          Purity: '≥ 99.5%',
          'Boiling Point': '77°C',
        },
        keyFeatures: ['Good solvency for resins', 'Fast release', 'Low residual odour'],
        applications: ['Flexible Packaging Inks', 'Adhesives', 'Coatings', 'Pharma'],
        industries: ['Printing Inks', 'Adhesives', 'Pharma'],
        safety: {
          handling: 'Flammable — handle with care.',
          storage: 'Cool, ventilated storage away from ignition.',
          shelfLife: '24 months',
          hazard: 'Flammable liquid (UN 1173)',
        },
        moq: '180 kg drum',
        coa: true,
        tags: ['flammable', 'ester'],
      },
    ],
  },
  {
    id: 'binders',
    name: 'Binders & Resins',
    tagline: 'The backbone of your formulation',
    description:
      'Polymer emulsions and resins that bind pigments and fillers into durable films — for paints, textiles, construction and adhesives.',
    icon: '🧴',
    items: [
      {
        id: 'acrylic-emulsion',
        name: 'Acrylic Emulsion',
        fullName: 'Pure & Styrene Acrylic Emulsions',
        description:
          'Waterborne acrylic binders providing excellent adhesion, water resistance and durability for decorative and industrial coatings.',
        image: '/images/products/acrylic-emulsion.jpg',
        hsnCode: '3906 90 00',
        grades: ['Pure acrylic', 'Styrene acrylic', 'Vinyl acrylic'],
        appearance: 'Milky white emulsion',
        packaging: ['50 kg carboys', '200 kg drums', '1000 kg IBC'],
        specifications: {
          'Solid Content': '48–52%',
          'pH Value': '7.5–9.5',
          'Tg (approx.)': '15–25°C',
          Viscosity: '200–2000 cP (grade dependent)',
        },
        keyFeatures: ['Excellent binding & adhesion', 'Water & weather resistance', 'Low VOC options'],
        applications: ['Emulsion Paints', 'Primers', 'Textile Finishing', 'Construction'],
        industries: ['Paint & Coatings', 'Construction', 'Textile'],
        safety: {
          storage: 'Protect from freezing; store 5–35°C.',
          shelfLife: '12 months',
          hazard: 'Non-hazardous',
        },
        moq: '50 kg',
        coa: true,
        tags: ['waterborne', 'binder'],
      },
      {
        id: 'alkyd-resin',
        name: 'Alkyd Resin',
        fullName: 'Short / Medium / Long Oil Alkyd Resins',
        description:
          'Versatile solvent-borne resins for enamels, primers and industrial coatings, offering good gloss, flow and durability.',
        image: '/images/products/alkyd-resin.jpg',
        hsnCode: '3907 50 00',
        grades: ['Short oil', 'Medium oil', 'Long oil'],
        appearance: 'Clear to amber viscous liquid',
        packaging: ['225 kg drums'],
        specifications: {
          'Oil Length': '35–65%',
          'Solid Content': '50–70%',
          'Acid Value': '≤ 10 mg KOH/g',
        },
        keyFeatures: ['Good gloss & flow', 'Durable films', 'Wide compatibility'],
        applications: ['Enamels', 'Primers', 'Industrial Coatings', 'Wood Finishes'],
        industries: ['Paint & Coatings'],
        safety: {
          handling: 'Combustible — keep away from heat.',
          storage: 'Cool, dry, ventilated.',
          shelfLife: '12 months',
          hazard: 'Combustible liquid',
        },
        moq: '225 kg drum',
        coa: true,
        tags: ['solventborne', 'resin'],
      },
      {
        id: 'epoxy-resin',
        name: 'Epoxy Resin',
        fullName: 'Bisphenol-A Epoxy Resin',
        synonyms: ['DGEBA', 'Liquid epoxy'],
        description:
          'High-performance resins for protective coatings, flooring, adhesives and composites with outstanding chemical resistance and adhesion.',
        image: '/images/products/epoxy-resin.jpg',
        casNumber: '25068-38-6',
        hsnCode: '3907 30 00',
        grades: ['Standard liquid', 'Low viscosity', 'Solid'],
        appearance: 'Clear viscous liquid',
        packaging: ['20 kg pails', '200 kg drums'],
        specifications: {
          'Epoxy Equivalent Weight': '182–192 g/eq',
          Viscosity: '11,000–14,000 cP @ 25°C',
          'Colour (Gardner)': '≤ 1',
        },
        keyFeatures: ['Excellent chemical resistance', 'Strong adhesion', 'Low shrinkage'],
        applications: ['Protective Coatings', 'Industrial Flooring', 'Adhesives', 'Composites'],
        industries: ['Paint & Coatings', 'Construction', 'Adhesives'],
        safety: {
          handling: 'May cause skin sensitisation — wear gloves.',
          storage: 'Cool, dry; crystallisation reversible by gentle warming.',
          shelfLife: '24 months',
          hazard: 'Irritant',
        },
        moq: '20 kg',
        coa: true,
        tags: ['resin', 'coatings'],
      },
    ],
  },
  {
    id: 'specialty-chemicals',
    name: 'Specialty Chemicals',
    tagline: 'Performance additives & auxiliaries',
    description:
      'Advanced auxiliaries and additives that fine-tune performance — brighteners, textile auxiliaries, dispersants and defoamers for demanding processes.',
    icon: '⚗️',
    items: [
      {
        id: 'optical-brighteners',
        name: 'Optical Brighteners',
        fullName: 'Fluorescent Whitening Agents (OBA)',
        synonyms: ['FWA', 'OBA'],
        description:
          'Fluorescent whitening agents that absorb UV and re-emit blue light, making textiles, paper, detergents and plastics appear whiter and brighter.',
        image: '/images/products/optical-brighteners.jpg',
        hsnCode: '3204 20 00',
        grades: ['Stilbene (textile)', 'Detergent grade', 'Paper grade'],
        appearance: 'Pale yellow powder / liquid',
        packaging: ['25 kg bags'],
        specifications: {
          Type: 'Fluorescent Whitening Agent',
          'Max Absorption': '340–370 nm',
          'Whiteness Increase': '15–30%',
        },
        keyFeatures: ['High whitening effect', 'Good substantivity', 'Multiple substrate grades'],
        applications: ['Textile Finishing', 'Paper', 'Detergents', 'Plastics'],
        industries: ['Textile', 'Paper', 'Detergents', 'Plastics'],
        safety: { storage: 'Cool, dry place.', shelfLife: '24 months' },
        moq: '25 kg',
        coa: true,
        tags: ['brightener', 'auxiliary'],
      },
      {
        id: 'textile-auxiliaries',
        name: 'Textile Auxiliaries',
        fullName: 'Pre-treatment, Dyeing & Finishing Auxiliaries',
        description:
          'A complete range of processing chemicals — wetting agents, levelling agents, softeners, binders and thickeners — for every stage of textile processing.',
        image: '/images/products/textile-auxiliaries.jpg',
        hsnCode: '3809 91 00',
        grades: ['Softeners', 'Levelling agents', 'Wetting agents', 'Thickeners'],
        appearance: 'Liquid / powder',
        packaging: ['50 kg carboys', '200 kg drums'],
        specifications: {
          Categories: 'Softeners, Binders, Thickeners, Levelling',
          Form: 'Liquid, Powder',
          Biodegradability: 'Eco-friendly options available',
        },
        keyFeatures: ['Full process coverage', 'Eco-friendly options', 'Technical support'],
        applications: ['Pre-treatment', 'Dyeing', 'Printing', 'Finishing'],
        industries: ['Textile'],
        safety: { storage: 'Cool, dry; protect from freezing (liquids).', shelfLife: '12–24 months' },
        moq: '50 kg',
        coa: true,
        tags: ['auxiliary', 'textile'],
      },
      {
        id: 'coating-additives',
        name: 'Coating Additives',
        fullName: 'Dispersants, Defoamers & Rheology Modifiers',
        description:
          'Performance-enhancing additives that improve pigment dispersion, control foam and tune rheology in water- and solvent-based coatings.',
        image: '/images/products/coating-additives.jpg',
        hsnCode: '3824 99 00',
        grades: ['Dispersants', 'Defoamers', 'Rheology modifiers', 'Wetting agents'],
        appearance: 'Liquid',
        packaging: ['30 kg / 200 kg drums'],
        specifications: {
          Types: 'Dispersants, Defoamers, Rheology Modifiers',
          Compatibility: 'Water-based & Solvent-based',
        },
        keyFeatures: ['Improved dispersion & stability', 'Effective foam control', 'Easy incorporation'],
        applications: ['Architectural Coatings', 'Industrial Paints', 'Automotive Coatings'],
        industries: ['Paint & Coatings'],
        safety: { storage: 'Cool, dry place.', shelfLife: '12 months' },
        moq: '30 kg',
        coa: true,
        tags: ['additive', 'coatings'],
      },
    ],
  },
];

/** Flattened list of every product with its category, for search/enquiry. */
export interface FlatProduct extends ProductSubItem {
  categoryId: string;
  categoryName: string;
  categoryIcon: string;
}

export const allProducts: FlatProduct[] = productsData.flatMap((cat) =>
  cat.items.map((item) => ({
    ...item,
    categoryId: cat.id,
    categoryName: cat.name,
    categoryIcon: cat.icon,
  }))
);

/** Unique industry tags across the catalogue, for filtering. */
export const allIndustries: string[] = Array.from(
  new Set(productsData.flatMap((c) => c.items.flatMap((i) => i.industries || [])))
).sort();
