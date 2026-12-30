import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Flame,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  Printer,
  Search,
  ShieldCheck,
  Droplets,
  Bug,
  X,
  Ruler,
  Layers,
  Award,
  Calculator,
} from 'lucide-react';
import { CATALOG_IMAGES } from './data/images.js';
import { PRODUCTS as PRODUCTS_DATA } from './data/products.js';
import Preloader from './components/Preloader.jsx';
import BeforeAfterSlider from './components/BeforeAfterSlider.jsx';

type ProductCategory = 'uPVC' | 'WPC' | 'PVC';

interface ProductSpec {
  label: string;
  value: string;
}

interface ProductItem {
  id: string;
  name: string;
  menuLabel?: string;
  category: ProductCategory;
  division: string;
  thickness: string;
  shortDesc: string;
  description: string;
  features: string[];
  applications: string[];
  finishes: string[];
  specs: ProductSpec[];
  diagramType:
    | 'casement-window'
    | 'sliding-window'
    | 'casement-door'
    | 'sliding-door'
    | 'upvc-profile'
    | 'wpc-frame'
    | 'cnc-door'
    | 'solid-door'
    | 'wpc-sheet'
    | 'wpc-jali'
    | 'wpc-kitchen'
    | 'pvc-wall-panel'
    | 'pvc-sheet'
    | 'moulded-pvc-door'
    | 'prelam-pvc-door'
    | 'pvc-kitchen'
    | 'louver-panel';
}

interface HeroSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  primaryFilter: 'All' | ProductCategory;
  primaryLabel: string;
}

interface ProjectItem {
  id: string;
  title: string;
  location: string;
  sector: string;
  productsUsed: string;
  scope: string;
  description: string;
  image: string;
  imageAlt: string;
  recommendedCategory: ProductCategory;
  recommendedProductId: string;
}

interface InquiryRecord {
  refId: string;
  name: string;
  phone: string;
  customerType: string;
  productName: string;
  notes: string;
  createdAt: string;
}

interface BoardShade {
  id: string;
  name: string;
  group: 'Plain Solid' | 'Prelam Wood-Grain';
  hex: string;
  edgeHex: string;
  finish: string;
  thicknesses: string;
  bestFor: string;
  recommendedProductId: string;
}

const CONTACT_PEOPLE = [
  {
    name: 'Surender Bhardwaj',
    role: 'Principal & Technical Sales',
    phoneDisplay: '+91-9811974609',
    phoneRaw: '919811974609',
    shortNumber: '9811974609',
  },
  {
    name: 'Vikas Bhardwaj',
    role: 'Director — Projects & uPVC/WPC Division',
    phoneDisplay: '+91-8368370854',
    phoneRaw: '918368370854',
    shortNumber: '8368370854',
  },
];

const PRIMARY_LOCATION = {
  title: 'Bhardwaj Plastiwood — Burari',
  address: 'Behind Ved Mandir, Keshav Nagar, Burari, Delhi 110084',
  landmark: 'Behind Ved Mandir, Keshav Nagar',
  coordinates: '28.780353145717378, 77.18300534146867',
  hours: 'Mon – Sun: 9:30 AM – 7:30 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=28.780353145717378,77.18300534146867',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=28.780353145717378,77.18300534146867',
  embedUrl:
    'https://maps.google.com/maps?q=28.780353145717378,77.18300534146867&z=16&output=embed',
};

const BOARD_SHADES: BoardShade[] = [
  {
    id: 'pure-white',
    name: 'Pure White',
    group: 'Plain Solid',
    hex: '#F3F4F1',
    edgeHex: '#CBD1CD',
    finish: 'Silky Matte / Plain',
    thicknesses: '5mm – 35mm',
    bestFor: 'Modular kitchens, ceilings, bathrooms & signage',
    recommendedProductId: 'wpc-sheet-board',
  },
  {
    id: 'natural-ivory',
    name: 'Natural Ivory',
    group: 'Plain Solid',
    hex: '#ECE2CE',
    edgeHex: '#C9BEA8',
    finish: 'Plain / Paintable Base',
    thicknesses: '5mm – 35mm',
    bestFor: 'WPC chaukhat frames, CNC doors & interiors',
    recommendedProductId: 'wpc-door-frame',
  },
  {
    id: 'natural-wood',
    name: 'Natural Wood Core',
    group: 'Plain Solid',
    hex: '#C8A882',
    edgeHex: '#9C7E5C',
    finish: 'Raw High-Density Board',
    thicknesses: '6mm – 30mm',
    bestFor: 'Plywood substitute, carpentry & laminate pressing',
    recommendedProductId: 'wpc-sheet-board',
  },
  {
    id: 'classic-brown',
    name: 'Classic Brown',
    group: 'Plain Solid',
    hex: '#66452E',
    edgeHex: '#46301F',
    finish: 'Silky Matte Solid',
    thicknesses: '5mm – 25mm',
    bestFor: 'Exterior partitions, vanities & heavy-use doors',
    recommendedProductId: 'pvc-sheet-board',
  },
  {
    id: 'slate-grey',
    name: 'Slate Grey',
    group: 'Plain Solid',
    hex: '#6B7275',
    edgeHex: '#484E51',
    finish: 'Modern Matte Solid',
    thicknesses: '8mm – 25mm',
    bestFor: 'Contemporary kitchens, wardrobes & office cabins',
    recommendedProductId: 'wpc-modular-kitchen',
  },
  {
    id: 'burma-teak',
    name: 'Burma Teak',
    group: 'Prelam Wood-Grain',
    hex: '#A66E3E',
    edgeHex: '#7A4E29',
    finish: 'Prelam / Embossed Grain',
    thicknesses: '4mm – 32mm',
    bestFor: 'Flush & prelam doors, wall paneling & elevation jali',
    recommendedProductId: 'prelam-pvc-door',
  },
  {
    id: 'rich-walnut',
    name: 'Rich Walnut',
    group: 'Prelam Wood-Grain',
    hex: '#4A2E1E',
    edgeHex: '#2E1C11',
    finish: 'Prelam Matte Wood',
    thicknesses: '4mm – 35mm',
    bestFor: 'Main CNC entrance doors, lower kitchen cabinets',
    recommendedProductId: 'cnc-design-wpc-door',
  },
  {
    id: 'golden-pine',
    name: 'Golden Pine',
    group: 'Prelam Wood-Grain',
    hex: '#DDBB8A',
    edgeHex: '#B08D57',
    finish: 'Light Timber Grain',
    thicknesses: '4mm – 25mm',
    bestFor: 'False ceilings, bright wall cladding & study rooms',
    recommendedProductId: 'pvc-wall-paneling',
  },
  {
    id: 'malaysian-wood',
    name: 'Malaysian Wood',
    group: 'Prelam Wood-Grain',
    hex: '#7C4A2A',
    edgeHex: '#54331C',
    finish: 'Deep Timber Prelam',
    thicknesses: '5mm – 30mm',
    bestFor: 'Corridors, institutional doors & facade louvers',
    recommendedProductId: 'wpc-jali-grills',
  },
  {
    id: 'apple-wood',
    name: 'Apple Wood',
    group: 'Prelam Wood-Grain',
    hex: '#A96A48',
    edgeHex: '#7D4C30',
    finish: 'Warm Satin Wood-Grain',
    thicknesses: '4mm – 25mm',
    bestFor: 'Wall panels, wardrobes & hotel room doors',
    recommendedProductId: 'pvc-wall-paneling',
  },
];

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'wpc-doors',
    kicker: 'Bhardwaj WPC Division · Keshav Nagar, Burari',
    title: 'Next-Generation WPC & PVC Doors, Frames & Sheets',
    subtitle:
      '100% waterproof, termite-proof, and fire-retardant wood substitutes engineered for Delhi homes, builders, and institutional tenders.',
    highlights: ['24mm – 35mm Doors', 'Zero Warping', '100% Termite Proof'],
    image: CATALOG_IMAGES.hero.wpcDoors,
    imageAlt: 'Exterior architectural facade clad with warm WPC louvers and doors',
    primaryFilter: 'WPC',
    primaryLabel: 'Explore WPC Range',
  },
  {
    id: 'upvc-windows',
    kicker: 'Bhardwaj uPVC Division · Acoustic Fenestration',
    title: 'Precision uPVC Sliding & Casement Windows & Doors',
    subtitle:
      'Lead-free, UV-stabilized multi-chamber profiles featuring multi-point locking, EPDM weather seals, and smooth stainless roller tracks.',
    highlights: ['2, 2.5 & 3 Track', 'Sound Insulation', 'Weather Sealed'],
    image: CATALOG_IMAGES.hero.upvcWindows,
    imageAlt: 'Two-track uPVC sliding glass doors with wide weather-sealed frames',
    primaryFilter: 'uPVC',
    primaryLabel: 'Explore uPVC Range',
  },
  {
    id: 'modular-interiors',
    kicker: 'Complete Interior Systems · Ready to Install',
    title: 'Modular Kitchens, Wall Paneling & False Ceilings',
    subtitle:
      'Moisture-resistant WPC and PVC cabinetry in Ivory, Walnut, Teak, and Golden Pine finishes built for decades of zero-rot use.',
    highlights: ['18mm – 20mm Carcass', '4mm – 5mm Panels', 'Zero Maintenance'],
    image: CATALOG_IMAGES.hero.modularInteriors,
    imageAlt: 'Waterproof modular kitchen built with Bhardwaj Plastiwood boards and panels',
    primaryFilter: 'PVC',
    primaryLabel: 'Explore PVC Range',
  },
];

const PRODUCTS: ProductItem[] = PRODUCTS_DATA as ProductItem[];

interface EstimatorOption {
  id: string;
  label: string;
  unitLabel: string;
  defaultArea: number;
  minArea: number;
  maxArea: number;
  coveragePerUnit: number;
  pieceName: string;
  tiers: {
    standard: { label: string; desc: string; minRate: number; maxRate: number; productId: string };
    premium: { label: string; desc: string; minRate: number; maxRate: number; productId: string };
    exterior: { label: string; desc: string; minRate: number; maxRate: number; productId: string };
  };
}

const ESTIMATOR_OPTIONS: EstimatorOption[] = [
  {
    id: 'wall-louvers',
    label: 'WPC/PVC Wall Louvers',
    unitLabel: 'Wall Area (sq. ft.)',
    defaultArea: 150,
    minArea: 20,
    maxArea: 2500,
    coveragePerUnit: 5,
    pieceName: 'fluted panels',
    tiers: {
      standard: {
        label: 'PVC Louvers — ₹480/Piece',
        desc: 'Rajshri IndiaMART @ ₹400/piece +20% (≈₹97/sq.ft.)',
        minRate: 97,
        maxRate: 97,
        productId: 'pvc-charcoal-louvers',
      },
      premium: {
        label: 'WPC Fluted Louvers',
        desc: 'Acoustic-friendly living & TV walls — from ₹480/piece',
        minRate: 97,
        maxRate: 125,
        productId: 'wpc-fluted-wall-louvers',
      },
      exterior: {
        label: 'Exterior WPC Louvers',
        desc: 'UV-resistant facade & balcony cladding',
        minRate: 125,
        maxRate: 160,
        productId: 'exterior-wpc-louvers',
      },
    },
  },
  {
    id: 'pvc-wall-panel',
    label: 'PVC Wall Paneling & Ceiling',
    unitLabel: 'Surface Area (sq. ft.)',
    defaultArea: 200,
    minArea: 40,
    maxArea: 3000,
    coveragePerUnit: 8,
    pieceName: 'T&G panels',
    tiers: {
      standard: {
        label: 'Solid Wall Panelling',
        desc: 'Rajshri ₹250/sq.ft. +20% = ₹300/sq.ft. (₹3,229/sqm)',
        minRate: 300,
        maxRate: 300,
        productId: 'pvc-wall-paneling',
      },
      premium: {
        label: 'Acoustic Wall Panelling',
        desc: 'Rajshri ₹300/sq.ft. +20% = ₹360/sq.ft. (₹3,875/sqm)',
        minRate: 300,
        maxRate: 360,
        productId: 'pvc-wall-paneling',
      },
      exterior: {
        label: 'Heavy Ceiling Grade',
        desc: 'Semi-outdoor covered soffits & false ceilings',
        minRate: 360,
        maxRate: 400,
        productId: 'pvc-wall-paneling',
      },
    },
  },
  {
    id: 'wpc-sheet',
    label: 'WPC Sheet / Board (8×4 ft)',
    unitLabel: 'Board Area (sq. ft.)',
    defaultArea: 160,
    minArea: 32,
    maxArea: 3200,
    coveragePerUnit: 32,
    pieceName: '8×4 ft sheets',
    tiers: {
      standard: {
        label: '6mm – 12mm Sheet',
        desc: 'Partitions, panelling & jali base (+20% updated)',
        minRate: 94,
        maxRate: 162,
        productId: 'wpc-sheet-board',
      },
      premium: {
        label: '18mm Cabinet Grade',
        desc: 'Waterproof kitchens & wardrobes (+20% updated)',
        minRate: 186,
        maxRate: 252,
        productId: 'wpc-sheet-board',
      },
      exterior: {
        label: '25mm – 35mm Heavy',
        desc: 'High-density structural joinery (+20% updated)',
        minRate: 276,
        maxRate: 384,
        productId: 'wpc-sheet-board',
      },
    },
  },
  {
    id: 'wpc-frame-door',
    label: 'WPC Door Frame & Doors',
    unitLabel: 'Total Opening Area (sq. ft.)',
    defaultArea: 105,
    minArea: 18,
    maxArea: 1500,
    coveragePerUnit: 21,
    pieceName: 'door sets',
    tiers: {
      standard: {
        label: 'Solid Panel Door — Ivory/Plain',
        desc: 'Rajshri ₹350/sq.ft. +20% = ₹420/sq.ft. (₹4,521/sqm)',
        minRate: 420,
        maxRate: 420,
        productId: 'moulded-pvc-door',
      },
      premium: {
        label: 'Prelam Solid Panel Door',
        desc: 'Prelam ₹400→₹480/sq.ft. · Brown/Wood-colour ₹450→₹540/sq.ft.',
        minRate: 480,
        maxRate: 540,
        productId: 'prelam-pvc-door',
      },
      exterior: {
        label: 'Flush / Moulded Solid WPC Door',
        desc: 'Hot-press ₹400→₹480 · Moulded solid ₹500→₹600/sq.ft. (₹5,167–6,458/sqm)',
        minRate: 480,
        maxRate: 600,
        productId: 'wpc-solid-door',
      },
    },
  },
  {
    id: 'upvc-windows',
    label: 'uPVC Sliding / Casement Windows',
    unitLabel: 'Window Area (sq. ft.)',
    defaultArea: 120,
    minArea: 20,
    maxArea: 2000,
    coveragePerUnit: 24,
    pieceName: 'approx. bays',
    tiers: {
      standard: {
        label: '2-Track / Openable Sliding',
        desc: 'Rajshri ₹300–500/sq.ft. +20% = ₹360–600/sq.ft. by size & glass',
        minRate: 360,
        maxRate: 600,
        productId: 'upvc-sliding-window',
      },
      premium: {
        label: '2.5 / 3-Track + Mesh',
        desc: '3-track/net ₹500→₹600 · glass window ₹550→₹660/sq.ft.',
        minRate: 600,
        maxRate: 660,
        productId: 'upvc-sliding-window',
      },
      exterior: {
        label: 'Casement / Premium uPVC',
        desc: 'Rajshri ₹800–1,000/sq.ft. +20% = ₹960–1,200/sq.ft.',
        minRate: 960,
        maxRate: 1200,
        productId: 'upvc-casement-window',
      },
    },
  },
];

const APPROVALS = [
  { code: 'MES', full: 'Military Engineer Services' },
  { code: 'CPWD', full: 'Central Public Works Dept.' },
  { code: 'PWD', full: 'Public Works Department' },
  { code: 'DDA', full: 'Delhi Development Authority' },
  { code: 'Railways', full: 'Indian Railways Works' },
  { code: 'SHB', full: 'State Housing Boards' },
];

const QUALITY_PILLARS = [
  {
    icon: Bug,
    title: '100% Termite Proof',
    detail: 'Polymer-mineral composite gives borers and termites zero cellulose to feed on.',
  },
  {
    icon: Droplets,
    title: '100% Waterproof',
    detail: 'Closed-cell density prevents swelling, rotting, or peeling in wet washrooms and kitchens.',
  },
  {
    icon: Flame,
    title: 'Fire Retardant',
    detail: 'Self-extinguishing formulation stops flame spread for safer residential and public spaces.',
  },
  {
    icon: ShieldCheck,
    title: 'Lead-Free Safe',
    detail: 'Formulated without lead or formaldehyde emissions for healthy indoor air quality.',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly',
    detail: '100% tree-free architectural wood substitute built for sustainable construction.',
  },
];

const COMPARISON_ROWS = [
  {
    property: 'Water & Moisture Resistance',
    plastiwood: '100% Waterproof (< 0.5% absorption)',
    timber: 'Swells, warps, and delaminates',
  },
  {
    property: 'Termite & Borer Attack',
    plastiwood: '100% Immune (Zero food source)',
    timber: 'Requires repeated chemical treatment',
  },
  {
    property: 'Seasonal Expansion / Jamming',
    plastiwood: 'Dimensionally stable year-round',
    timber: 'Expands in monsoon, jams frames',
  },
  {
    property: 'Fire Performance',
    plastiwood: 'Fire retardant & self-extinguishing',
    timber: 'Supports rapid flame spread',
  },
  {
    property: 'Routine Maintenance',
    plastiwood: 'Washable, no repainting needed',
    timber: 'Periodic polishing & varnishing',
  },
  {
    property: 'Environmental Footprint',
    plastiwood: 'Tree-free, recyclable, lead-free',
    timber: 'Deforestation & VOC adhesives',
  },
];

const PROJECTS: ProjectItem[] = [
  {
    id: 'ncr-apartments',
    title: 'North Delhi Residential Villa & Elevation',
    location: 'Keshav Nagar & Burari, Delhi NCR',
    sector: 'Residential Builder Supply',
    productsUsed: 'uPVC 3-Track Sliding Windows · WPC Elevation Louvers',
    scope: '3-Storey Residence · Full Facade Package',
    description:
      'Complete exterior fenestration featuring crisp white uPVC sliding windows alongside warm teak-toned vertical WPC elevation louver screens engineered for harsh North Indian sun and rain.',
    image: CATALOG_IMAGES.projects.villaElevation,
    imageAlt: 'Modern residence elevation with exterior WPC louvers and weatherproof openings',
    recommendedCategory: 'uPVC',
    recommendedProductId: 'upvc-sliding-window',
  },
  {
    id: 'cnc-entrances',
    title: 'WPC Chaukhat & CNC Main Doors',
    location: 'Model Town & Rohini, North Delhi',
    sector: 'Private Residences & Architects',
    productsUsed: 'CNC Design WPC Door · Solid WPC Door Frame',
    scope: '18 Custom Entrance & Interior Suites',
    description:
      '32mm solid high-density fluted CNC entrance doors paired with termite-proof WPC chaukhat frames in deep walnut matte finish for monsoon-proof, crack-free door installations.',
    image: CATALOG_IMAGES.projects.cncEntrance,
    imageAlt: 'CNC routed WPC main entrance door in a solid matching chaukhat frame',
    recommendedCategory: 'WPC',
    recommendedProductId: 'cnc-design-wpc-door',
  },
  {
    id: 'institutional-interiors',
    title: 'Commercial Suite & Acoustic Interiors',
    location: 'Burari & Outer Ring Road, Delhi NCR',
    sector: 'Commercial & Contractor Supply',
    productsUsed: 'Golden Pine & Walnut PVC Panels · Flush WPC Door',
    scope: '11,500 sq.ft Wall & Ceiling Cladding',
    description:
      'Dry-installation commercial fit-out combining Golden Pine and Rich Walnut prelam PVC wall panels, white modular false ceiling grids, and matching solid flush WPC doors.',
    image: CATALOG_IMAGES.projects.commercialInteriors,
    imageAlt: 'Warm fluted WPC louver interior wall paneling and commercial finishes',
    recommendedCategory: 'PVC',
    recommendedProductId: 'pvc-wall-paneling',
  },
];

/* Crisp CAD-style Architectural SVG Product Diagrams */
function ProductDiagram({
  type,
  category,
  compact = false,
}: {
  type: ProductItem['diagramType'];
  category: ProductCategory;
  compact?: boolean;
}) {
  const strokePrimary =
    category === 'uPVC' ? '#1e293b' : category === 'WPC' ? '#78350f' : '#1b4332';
  const accent =
    category === 'uPVC' ? '#0284c7' : category === 'WPC' ? '#d97706' : '#2d6a4f';
  const fillLight =
    category === 'uPVC' ? '#e2e8f0' : category === 'WPC' ? '#fde68a' : '#d1fae5';
  const bgClass =
    category === 'uPVC'
      ? 'cad-grid-bg-upvc'
      : category === 'WPC'
      ? 'cad-grid-bg-wpc'
      : 'cad-grid-bg';

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${bgClass} ${
        compact ? 'h-44 w-full' : 'h-64 sm:h-72 w-full rounded-xl border border-slate-200'
      }`}
    >
      <svg
        viewBox="0 0 280 180"
        className="w-full h-full p-5"
        role="img"
        aria-label={`${type.replace(/-/g, ' ')} architectural diagram`}
      >
        {/* Subtle technical corner marks */}
        <path d="M12 20 V12 H20 M260 12 H268 V20 M268 160 V168 H260 M20 168 H12 V160" fill="none" stroke={strokePrimary} strokeOpacity="0.22" strokeWidth="1.2" />

        {type === 'casement-window' && (
          <g>
            {/* Outer uPVC frame */}
            <rect x="64" y="24" width="152" height="122" fill="#fff" stroke={strokePrimary} strokeWidth="4" rx="2" />
            <rect x="74" y="34" width="62" height="102" fill="#e0f2fe" stroke={strokePrimary} strokeWidth="2.5" />
            <rect x="144" y="34" width="62" height="102" fill="#e0f2fe" stroke={strokePrimary} strokeWidth="2.5" />
            {/* Hinged swing dashed lines */}
            <path d="M74 34 L136 85 L74 136" fill="none" stroke={accent} strokeWidth="1.4" strokeDasharray="5 4" />
            <path d="M206 34 L144 85 L206 136" fill="none" stroke={accent} strokeWidth="1.4" strokeDasharray="5 4" />
            {/* Handle */}
            <rect x="131" y="79" width="4" height="14" rx="1" fill={strokePrimary} />
            <rect x="145" y="79" width="4" height="14" rx="1" fill={strokePrimary} />
            {/* Glazing reflections */}
            <line x1="86" y1="54" x2="106" y2="38" stroke="#fff" strokeWidth="2.5" strokeOpacity="0.85" />
            <line x1="158" y1="54" x2="178" y2="38" stroke="#fff" strokeWidth="2.5" strokeOpacity="0.85" />
            {/* Dimension line */}
            <line x1="64" y1="160" x2="216" y2="160" stroke={strokePrimary} strokeOpacity="0.55" strokeWidth="1" />
            <text x="140" y="157" textAnchor="middle" fontSize="9" fill={strokePrimary} fontFamily="IBM Plex Mono, monospace">60mm–70mm FRAME</text>
          </g>
        )}

        {type === 'sliding-window' && (
          <g>
            {/* Outer multi-track frame */}
            <rect x="44" y="28" width="192" height="108" fill="#fff" stroke={strokePrimary} strokeWidth="4" rx="2" />
            {/* Panel 1 */}
            <rect x="52" y="36" width="64" height="92" fill="#e0f2fe" stroke={strokePrimary} strokeWidth="2.2" />
            {/* Panel 2 (Mesh subtle hatch) */}
            <rect x="108" y="36" width="64" height="92" fill="#f1f5f9" fillOpacity="0.85" stroke={strokePrimary} strokeWidth="2.2" />
            <line x1="116" y1="36" x2="116" y2="128" stroke={strokePrimary} strokeOpacity="0.18" strokeWidth="1" />
            <line x1="132" y1="36" x2="132" y2="128" stroke={strokePrimary} strokeOpacity="0.18" strokeWidth="1" />
            <line x1="148" y1="36" x2="148" y2="128" stroke={strokePrimary} strokeOpacity="0.18" strokeWidth="1" />
            {/* Panel 3 */}
            <rect x="164" y="36" width="64" height="92" fill="#e0f2fe" stroke={strokePrimary} strokeWidth="2.2" />
            {/* Sliding arrows */}
            <path d="M74 82 H96 M90 77 L96 82 L90 87" fill="none" stroke={accent} strokeWidth="1.8" />
            <path d="M206 82 H184 M190 77 L184 82 L190 87" fill="none" stroke={accent} strokeWidth="1.8" />
            {/* 3 Track schematic base */}
            <rect x="44" y="143" width="192" height="12" fill="#cbd5e1" stroke={strokePrimary} strokeWidth="1.2" />
            <line x1="48" y1="147" x2="232" y2="147" stroke={accent} strokeWidth="1.5" />
            <line x1="48" y1="151" x2="232" y2="151" stroke={strokePrimary} strokeWidth="1.5" />
            <text x="140" y="166" textAnchor="middle" fontSize="9" fill={strokePrimary} fontFamily="IBM Plex Mono, monospace">2 / 2.5 / 3 TRACK SYSTEM</text>
          </g>
        )}

        {type === 'casement-door' && (
          <g>
            {/* Tall frame */}
            <rect x="86" y="16" width="108" height="142" fill="#fff" stroke={strokePrimary} strokeWidth="4" rx="1" />
            <rect x="96" y="26" width="42" height="122" fill="#e0f2fe" stroke={strokePrimary} strokeWidth="2.4" />
            <rect x="142" y="26" width="42" height="122" fill="#e0f2fe" stroke={strokePrimary} strokeWidth="2.4" />
            {/* Midrail */}
            <line x1="96" y1="108" x2="138" y2="108" stroke={strokePrimary} strokeWidth="4" />
            <line x1="142" y1="108" x2="184" y2="108" stroke={strokePrimary} strokeWidth="4" />
            {/* 3D hinges */}
            <rect x="92" y="40" width="4" height="10" fill={accent} />
            <rect x="92" y="84" width="4" height="10" fill={accent} />
            <rect x="92" y="128" width="4" height="10" fill={accent} />
            {/* Handles */}
            <rect x="131" y="82" width="4" height="18" rx="1" fill={strokePrimary} />
            <rect x="145" y="82" width="4" height="18" rx="1" fill={strokePrimary} />
            <line x1="208" y1="16" x2="208" y2="158" stroke={strokePrimary} strokeOpacity="0.45" strokeWidth="1" />
            <text x="214" y="88" fontSize="8.5" fill={strokePrimary} fontFamily="IBM Plex Mono, monospace" transform="rotate(90 214 88)" textAnchor="middle">HEAVY HINGE</text>
          </g>
        )}

        {type === 'sliding-door' && (
          <g>
            <rect x="42" y="22" width="196" height="130" fill="#fff" stroke={strokePrimary} strokeWidth="4" rx="1" />
            <rect x="52" y="30" width="96" height="114" fill="#dbeafe" stroke={strokePrimary} strokeWidth="2.5" />
            <rect x="132" y="30" width="96" height="114" fill="#e0f2fe" fillOpacity="0.92" stroke={strokePrimary} strokeWidth="2.5" />
            {/* Glass shimmer */}
            <path d="M64 60 L92 36 M174 60 L202 36" stroke="#fff" strokeWidth="3" strokeOpacity="0.8" />
            {/* Arrows */}
            <path d="M84 86 H114 M106 80 L114 86 L106 92" fill="none" stroke={accent} strokeWidth="2" />
            <path d="M196 86 H166 M174 80 L166 86 L174 92" fill="none" stroke={accent} strokeWidth="2" />
            {/* Twin tandem roller indicator */}
            <circle cx="72" cy="147" r="3" fill={strokePrimary} />
            <circle cx="122" cy="147" r="3" fill={strokePrimary} />
            <circle cx="158" cy="147" r="3" fill={strokePrimary} />
            <circle cx="208" cy="147" r="3" fill={strokePrimary} />
            <text x="140" y="166" textAnchor="middle" fontSize="9" fill={strokePrimary} fontFamily="IBM Plex Mono, monospace">2-TRACK WIDE OPENING</text>
          </g>
        )}

        {type === 'upvc-profile' && (
          <g>
            {/* Multi-chamber technical extrusion cross-section */}
            <path
              d="M65 40 H155 V78 H195 V142 H65 Z"
              fill="#ffffff"
              stroke={strokePrimary}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Internal chambers */}
            <rect x="74" y="49" width="24" height="36" fill="#e2e8f0" stroke={strokePrimary} strokeWidth="1.5" />
            <rect x="102" y="49" width="44" height="36" fill="#bae6fd" stroke={accent} strokeWidth="1.8" />
            {/* GI Steel reinforcement channel inside central chamber */}
            <path d="M108 55 H140 V79 H108" fill="none" stroke={strokePrimary} strokeWidth="2.5" />
            <rect x="74" y="90" width="38" height="43" fill="#e2e8f0" stroke={strokePrimary} strokeWidth="1.5" />
            <rect x="117" y="90" width="32" height="43" fill="#e2e8f0" stroke={strokePrimary} strokeWidth="1.5" />
            <rect x="154" y="90" width="32" height="43" fill="#e2e8f0" stroke={strokePrimary} strokeWidth="1.5" />
            {/* EPDM Gasket dots */}
            <circle cx="155" cy="84" r="3.5" fill={accent} />
            <circle cx="195" cy="106" r="3.5" fill={accent} />
            {/* Labels */}
            <text x="140" y="163" textAnchor="middle" fontSize="9" fill={strokePrimary} fontFamily="IBM Plex Mono, monospace">MULTI-CHAMBER + GI CORE</text>
          </g>
        )}

        {type === 'wpc-frame' && (
          <g>
            {/* Isometric / Rabbeted Chaukhat Profile Cross-Section */}
            <path
              d="M72 34 H178 V74 H210 V142 H72 Z"
              fill="#f5e6d3"
              stroke={strokePrimary}
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {/* Wood grain lines inside section */}
            <path d="M84 54 H166 M84 74 H166 M84 94 H198 M84 114 H198 M84 130 H198" stroke="#92400e" strokeOpacity="0.22" strokeWidth="1.4" />
            {/* Rebate highlight */}
            <path d="M178 34 V74 H210" fill="none" stroke={accent} strokeWidth="2.5" />
            {/* Screw holdfast indicator */}
            <line x1="48" y1="90" x2="96" y2="90" stroke={strokePrimary} strokeWidth="2.5" />
            <rect x="44" y="84" width="6" height="12" fill={strokePrimary} />
            <text x="140" y="163" textAnchor="middle" fontSize="9" fill={strokePrimary} fontFamily="IBM Plex Mono, monospace">3×2" TO 6×2.5" CHAUKHAT</text>
          </g>
        )}

        {type === 'cnc-door' && (
          <g>
            {/* Solid door frame */}
            <rect x="86" y="16" width="108" height="142" fill="#7c2d12" stroke={strokePrimary} strokeWidth="3.5" rx="2" />
            {/* Door slab */}
            <rect x="94" y="23" width="92" height="129" fill="#c28e5c" stroke={strokePrimary} strokeWidth="1.8" />
            {/* 3D CNC geometric routed arches/flutes */}
            <rect x="106" y="34" width="68" height="106" fill="none" stroke="#5b240b" strokeWidth="2" />
            <line x1="118" y1="34" x2="118" y2="140" stroke="#5b240b" strokeWidth="1.6" />
            <line x1="130" y1="34" x2="130" y2="140" stroke="#5b240b" strokeWidth="1.6" />
            <line x1="142" y1="34" x2="142" y2="140" stroke="#5b240b" strokeWidth="1.6" />
            <line x1="154" y1="34" x2="154" y2="140" stroke="#5b240b" strokeWidth="1.6" />
            <line x1="166" y1="34" x2="166" y2="140" stroke="#5b240b" strokeWidth="1.6" />
            {/* Diagonal motif */}
            <path d="M106 87 L140 53 L174 87 L140 121 Z" fill="#c28e5c" stroke="#5b240b" strokeWidth="2.4" />
            <path d="M118 87 L140 65 L162 87 L140 109 Z" fill="none" stroke="#fef3c7" strokeOpacity="0.55" strokeWidth="1.4" />
            {/* Steel pull handle */}
            <rect x="176" y="68" width="3.5" height="44" rx="1.5" fill="#e2e8f0" stroke="#334155" strokeWidth="0.8" />
            <text x="140" y="169" textAnchor="middle" fontSize="9" fill={strokePrimary} fontFamily="IBM Plex Mono, monospace">24mm–35mm 3D CNC</text>
          </g>
        )}

        {type === 'solid-door' && (
          <g>
            {/* Outer frame */}
            <rect x="86" y="16" width="108" height="142" fill="#92400e" stroke={strokePrimary} strokeWidth="3.5" rx="2" />
            {/* Hot press solid panel */}
            <rect x="94" y="23" width="92" height="129" fill="#d4a373" stroke={strokePrimary} strokeWidth="1.6" />
            {/* Subtle wood grain lines */}
            <path d="M104 23 V152 M122 23 V152 M140 23 V152 M158 23 V152 M176 23 V152" stroke="#78350f" strokeOpacity="0.16" strokeWidth="1.2" />
            {/* Inset classic panels */}
            <rect x="108" y="34" width="64" height="44" fill="none" stroke="#78350f" strokeWidth="2" />
            <rect x="108" y="92" width="64" height="46" fill="none" stroke="#78350f" strokeWidth="2" />
            {/* Lever lock */}
            <circle cx="174" cy="84" r="3.5" fill="#1e293b" />
            <rect x="163" y="82.5" width="12" height="3" rx="1" fill="#1e293b" />
            <text x="140" y="169" textAnchor="middle" fontSize="9" fill={strokePrimary} fontFamily="IBM Plex Mono, monospace">SOLID HOT-PRESS CORE</text>
          </g>
        )}

        {type === 'wpc-sheet' && (
          <g>
            {/* Stacked isometric 8x4 boards */}
            <polygon points="56,112 162,74 226,96 120,134" fill="#d97706" fillOpacity="0.22" stroke={strokePrimary} strokeWidth="2" />
            <polygon points="56,96 162,58 226,80 120,118" fill="#f5e6d3" stroke={strokePrimary} strokeWidth="2.2" />
            <polygon points="56,96 120,118 120,128 56,106" fill="#d4a373" stroke={strokePrimary} strokeWidth="1.8" />
            <polygon points="120,118 226,80 226,90 120,128" fill="#b45309" stroke={strokePrimary} strokeWidth="1.8" />
            <polygon points="56,74 162,36 226,58 120,96" fill="#fffbeb" stroke={strokePrimary} strokeWidth="2.2" />
            <polygon points="56,74 120,96 120,104 56,82" fill="#d4a373" stroke={strokePrimary} strokeWidth="1.8" />
            <polygon points="120,96 226,58 226,66 120,104" fill="#92400e" stroke={strokePrimary} strokeWidth="1.8" />
            <text x="140" y="160" textAnchor="middle" fontSize="9" fill={strokePrimary} fontFamily="IBM Plex Mono, monospace">8×4 FT · 5mm–35mm</text>
          </g>
        )}

        {type === 'wpc-jali' && (
          <g>
            {/* Decorative geometric lattice panel */}
            <rect x="74" y="20" width="132" height="128" fill="#b45309" fillOpacity="0.9" stroke={strokePrimary} strokeWidth="3" />
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3].map((col) => {
                const cx = 92 + col * 32;
                const cy = 38 + row * 31;
                return (
                  <g key={`${row}-${col}`}>
                    <polygon
                      points={`${cx},${cy - 10} ${cx + 10},${cy} ${cx},${cy + 10} ${cx - 10},${cy}`}
                      fill="#faf6f1"
                      stroke="#78350f"
                      strokeWidth="1"
                    />
                  </g>
                );
              })
            )}
            <text x="140" y="164" textAnchor="middle" fontSize="9" fill={strokePrimary} fontFamily="IBM Plex Mono, monospace">6mm–12mm CNC JALI</text>
          </g>
        )}

        {type === 'wpc-kitchen' && (
          <g>
            {/* Upper cabinets */}
            <rect x="44" y="24" width="60" height="40" fill="#fef3c7" stroke={strokePrimary} strokeWidth="2.2" />
            <rect x="108" y="24" width="60" height="40" fill="#fef3c7" stroke={strokePrimary} strokeWidth="2.2" />
            <rect x="172" y="24" width="64" height="40" fill="#fef3c7" stroke={strokePrimary} strokeWidth="2.2" />
            {/* Countertop */}
            <rect x="38" y="88" width="204" height="8" fill="#334155" />
            {/* Lower waterproof cabinets */}
            <rect x="44" y="96" width="60" height="50" fill="#b45309" fillOpacity="0.88" stroke={strokePrimary} strokeWidth="2.2" />
            <rect x="108" y="96" width="60" height="23" fill="#d97706" fillOpacity="0.88" stroke={strokePrimary} strokeWidth="2" />
            <rect x="108" y="123" width="60" height="23" fill="#b45309" fillOpacity="0.88" stroke={strokePrimary} strokeWidth="2" />
            <rect x="172" y="96" width="64" height="50" fill="#b45309" fillOpacity="0.88" stroke={strokePrimary} strokeWidth="2.2" />
            {/* Handles */}
            <line x1="66" y1="56" x2="82" y2="56" stroke={strokePrimary} strokeWidth="2.5" />
            <line x1="130" y1="107" x2="146" y2="107" stroke="#fff" strokeWidth="2.2" />
            <line x1="130" y1="134" x2="146" y2="134" stroke="#fff" strokeWidth="2.2" />
            <text x="140" y="164" textAnchor="middle" fontSize="9" fill={strokePrimary} fontFamily="IBM Plex Mono, monospace">18mm–20mm CARCASS</text>
          </g>
        )}

        {type === 'pvc-wall-panel' && (
          <g>
            {/* Interlocking fluted wall slats */}
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <g key={i}>
                <rect
                  x={48 + i * 26}
                  y="24"
                  width="24"
                  height="118"
                  fill={i % 2 === 0 ? '#d8f3dc' : '#b7e4c7'}
                  stroke={strokePrimary}
                  strokeWidth="1.6"
                />
                <line x1={54 + i * 26} y1="24" x2={54 + i * 26} y2="142" stroke={accent} strokeOpacity="0.35" strokeWidth="1" />
                <line x1={62 + i * 26} y1="24" x2={62 + i * 26} y2="142" stroke={accent} strokeOpacity="0.35" strokeWidth="1" />
              </g>
            ))}
            {/* Interlock callout */}
            <line x1="48" y1="150" x2="230" y2="150" stroke={strokePrimary} strokeOpacity="0.55" strokeWidth="1" />
            <text x="140" y="164" textAnchor="middle" fontSize="9" fill={strokePrimary} fontFamily="IBM Plex Mono, monospace">4mm–5mm T&amp;G PANELS</text>
          </g>
        )}

        {type === 'pvc-sheet' && (
          <g>
            {/* Four surface finish fan swatches */}
            <rect x="44" y="34" width="60" height="96" fill="#ffffff" stroke={strokePrimary} strokeWidth="2.2" rx="2" />
            <rect x="92" y="42" width="60" height="96" fill="#d1fae5" stroke={strokePrimary} strokeWidth="2.2" rx="2" />
            <rect x="140" y="34" width="60" height="96" fill="#e7f1ec" stroke={strokePrimary} strokeWidth="2.2" rx="2" />
            <rect x="178" y="42" width="58" height="96" fill="#1b4332" fillOpacity="0.16" stroke={strokePrimary} strokeWidth="2.2" rx="2" />
            {/* Embossed texture lines */}
            <path d="M148 56 H192 M148 70 H192 M148 84 H192 M148 98 H192" stroke={strokePrimary} strokeOpacity="0.35" strokeWidth="1.2" />
            <path d="M188 64 L224 100 M188 86 L224 122" stroke={strokePrimary} strokeOpacity="0.3" strokeWidth="1.2" />
            <text x="140" y="160" textAnchor="middle" fontSize="9" fill={strokePrimary} fontFamily="IBM Plex Mono, monospace">PLAIN · PRINTED · PRELAM</text>
          </g>
        )}

        {type === 'moulded-pvc-door' && (
          <g>
            <rect x="86" y="16" width="108" height="142" fill="#e7f1ec" stroke={strokePrimary} strokeWidth="3.5" rx="2" />
            <rect x="94" y="23" width="92" height="129" fill="#f8fafc" stroke={strokePrimary} strokeWidth="1.6" />
            {/* 4-Panel Moulded Classic Relief */}
            <rect x="104" y="32" width="32" height="44" fill={fillLight} stroke={strokePrimary} strokeWidth="1.6" />
            <rect x="144" y="32" width="32" height="44" fill={fillLight} stroke={strokePrimary} strokeWidth="1.6" />
            <rect x="104" y="88" width="32" height="52" fill={fillLight} stroke={strokePrimary} strokeWidth="1.6" />
            <rect x="144" y="88" width="32" height="52" fill={fillLight} stroke={strokePrimary} strokeWidth="1.6" />
            <circle cx="179" cy="82" r="3" fill={strokePrimary} />
            <text x="140" y="169" textAnchor="middle" fontSize="9" fill={strokePrimary} fontFamily="IBM Plex Mono, monospace">25mm–30mm MOULDED</text>
          </g>
        )}

        {type === 'prelam-pvc-door' && (
          <g>
            <rect x="86" y="16" width="108" height="142" fill="#1b4332" stroke={strokePrimary} strokeWidth="3.5" rx="2" />
            <rect x="94" y="23" width="92" height="129" fill="#d4b48c" stroke={strokePrimary} strokeWidth="1.6" />
            {/* Vertical brushed laminate inlays */}
            <rect x="112" y="23" width="6" height="129" fill="#1b4332" fillOpacity="0.45" />
            <rect x="122" y="23" width="2" height="129" fill="#1b4332" fillOpacity="0.3" />
            {/* Horizontal hairline inlay */}
            <line x1="94" y1="68" x2="186" y2="68" stroke="#1b4332" strokeOpacity="0.38" strokeWidth="1.5" />
            <line x1="94" y1="112" x2="186" y2="112" stroke="#1b4332" strokeOpacity="0.38" strokeWidth="1.5" />
            <rect x="172" y="74" width="4" height="22" rx="1" fill="#0f172a" />
            <text x="140" y="169" textAnchor="middle" fontSize="9" fill={strokePrimary} fontFamily="IBM Plex Mono, monospace">PRELAM SCRATCH-SAFE</text>
          </g>
        )}

        {type === 'pvc-kitchen' && (
          <g>
            {/* Tall pantry + modular grid */}
            <rect x="44" y="22" width="44" height="122" fill="#d8f3dc" stroke={strokePrimary} strokeWidth="2.2" />
            <rect x="94" y="22" width="68" height="38" fill="#ffffff" stroke={strokePrimary} strokeWidth="2.2" />
            <rect x="166" y="22" width="68" height="38" fill="#ffffff" stroke={strokePrimary} strokeWidth="2.2" />
            <rect x="90" y="84" width="148" height="8" fill={strokePrimary} />
            <rect x="94" y="92" width="68" height="52" fill="#2d6a4f" fillOpacity="0.22" stroke={strokePrimary} strokeWidth="2.2" />
            <rect x="166" y="92" width="68" height="52" fill="#2d6a4f" fillOpacity="0.22" stroke={strokePrimary} strokeWidth="2.2" />
            {/* Handles */}
            <line x1="80" y1="74" x2="80" y2="94" stroke={strokePrimary} strokeWidth="2.4" />
            <line x1="120" y1="104" x2="136" y2="104" stroke={strokePrimary} strokeWidth="2.4" />
            <line x1="192" y1="104" x2="208" y2="104" stroke={strokePrimary} strokeWidth="2.4" />
            <text x="140" y="164" textAnchor="middle" fontSize="9" fill={strokePrimary} fontFamily="IBM Plex Mono, monospace">18mm–20mm PVC CABINET</text>
          </g>
        )}

        {type === 'louver-panel' && (
          <g>
            {/* Outer backing panel */}
            <rect x="46" y="22" width="188" height="122" fill="#f1f5f9" stroke={strokePrimary} strokeWidth="2" />
            {/* Vertical fluted louver slats */}
            {Array.from({ length: 11 }).map((_, idx) => {
              const x = 54 + idx * 16;
              return (
                <g key={idx}>
                  <rect x={x} y="26" width="10" height="114" fill="#d8f3dc" stroke={strokePrimary} strokeWidth="1.5" />
                  <line x1={x + 3} y1="27" x2={x + 3} y2="139" stroke={accent} strokeWidth="1.1" strokeOpacity="0.6" />
                </g>
              );
            })}
            {/* Interlocking edge highlight */}
            <line x1="46" y1="152" x2="234" y2="152" stroke={strokePrimary} strokeWidth="1" strokeDasharray="3 2" />
            <text x="140" y="166" textAnchor="middle" fontSize="9" fill={strokePrimary} fontFamily="IBM Plex Mono, monospace">INTERLOCKING FLUTED LOUVERS</text>
          </g>
        )}
      </svg>
    </div>
  );
}

/* Fallback-safe architectural image component */
function ResilientImage({
  src,
  alt,
  className,
  fallbackTitle,
  loading = 'lazy',
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  loading?: 'eager' | 'lazy';
}) {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [src]);

  if (errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1B4332] to-[#0F172A] text-white p-6 text-center ${
          className || ''
        }`}
      >
        <Building2 className="w-10 h-10 text-amber-400 mb-3" />
        <span className="font-semibold text-base tracking-tight">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}

/* Catalog photo container with automatic CAD diagram fallback */
function ProductMedia({
  src,
  alt,
  diagramType,
  category,
  compact = false,
}: {
  src?: string;
  alt: string;
  diagramType: ProductItem['diagramType'];
  category: ProductCategory;
  compact?: boolean;
}) {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [src]);

  if (!src || errored) {
    return <ProductDiagram type={diagramType} category={category} compact={compact} />;
  }

  return (
    <div
      className={`relative overflow-hidden bg-slate-100 ${
        compact ? 'h-44 w-full' : 'h-64 sm:h-72 w-full rounded-xl border border-slate-200'
      }`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setErrored(true)}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}

function buildBrochureHtml(): string {
  const groupRows = (cat: ProductCategory) =>
    PRODUCTS.filter((p) => p.category === cat)
      .map(
        (p) => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#0f172a;">${p.name}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;font-family:monospace;color:#1b4332;">${p.thickness}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#334155;">${p.shortDesc}<br /><span style="color:#64748b;font-size:11px;">${p.description}</span></td>
        <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#475569;">${p.features.join('<br />• ')}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#475569;">${p.finishes.join(', ')}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#475569;">${p.applications.join(', ')}</td>
      </tr>`
      )
      .join('');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Bhardwaj Plastiwood — Product Specification Brochure</title>
</head>
<body style="font-family:Arial,Helvetica,sans-serif;max-width:960px;margin:32px auto;padding:0 24px;color:#0f172a;line-height:1.5;">
  <header style="border-bottom:3px solid #1b4332;padding-bottom:18px;margin-bottom:24px;">
    <h1 style="margin:0;color:#1b4332;font-size:28px;">Bhardwaj Plastiwood</h1>
    <p style="margin:6px 0 0;color:#475569;font-size:15px;">Proven Quality WPC, uPVC &amp; PVC Architectural Solutions at the Best Price</p>
    <p style="margin:8px 0 0;font-size:13px;color:#0f172a;"><strong>Surender Bhardwaj:</strong> +91-9811974609 &nbsp;|&nbsp; <strong>Vikas Bhardwaj:</strong> +91-8368370854</p>
    <p style="margin:4px 0 0;font-size:13px;color:#334155;"><strong>Address:</strong> Behind Ved Mandir, Keshav Nagar, Burari, Delhi 110084 &nbsp;|&nbsp; <strong>Coordinates:</strong> 28.780353145717378, 77.18300534146867</p>
  </header>
  <p style="font-size:13px;color:#334155;margin-bottom:12px;"><strong>Institutional Compatibility:</strong> MES (Military Engineer Services) · CPWD · PWD · DDA · Indian Railways · State Housing Boards</p>
  <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:14px 16px;margin-bottom:24px;font-size:13px;color:#14532d;line-height:1.7;">
    <strong>Why Bhardwaj Plastiwood?</strong><br />
    • 100% waterproof &amp; termite-proof — no swelling, warping or pest treatment<br />
    • Factory-finished boards, doors &amp; profiles — virtually no painting or polishing needed<br />
    • Ideal for bathrooms, balconies, kitchens &amp; exteriors where wood/plywood fail<br />
    • Site measurement, fabrication guidance &amp; installation support across Delhi NCR<br />
    <strong>How to order:</strong> Call/WhatsApp <strong>+91-8368370854</strong> (Vikas Bhardwaj) or <strong>+91-9811974609</strong> (Surender Bhardwaj) with your sizes — or use the estimator on our website for an indicative rate, then confirm the exact site quote with our team.<br />
    <strong>Care:</strong> Clean with a soft damp cloth; avoid harsh solvents. Ask our team for project-specific warranty &amp; installation guidance.
  </div>
  ${(['uPVC', 'WPC', 'PVC'] as ProductCategory[])
    .map(
      (cat) => `
    <section style="margin-bottom:28px;">
      <h2 style="font-size:18px;color:#1b4332;margin:0 0 10px;border-bottom:1px solid #cbd5e1;padding-bottom:6px;">${cat} Range</h2>
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        <thead>
          <tr style="background:#f8fafc;text-align:left;">
            <th style="padding:10px 12px;border-bottom:2px solid #cbd5e1;">Product</th>
            <th style="padding:10px 12px;border-bottom:2px solid #cbd5e1;">Thickness / Spec</th>
            <th style="padding:10px 12px;border-bottom:2px solid #cbd5e1;">Overview</th>
            <th style="padding:10px 12px;border-bottom:2px solid #cbd5e1;">Key Features</th>
            <th style="padding:10px 12px;border-bottom:2px solid #cbd5e1;">Finishes &amp; Options</th>
            <th style="padding:10px 12px;border-bottom:2px solid #cbd5e1;">Key Applications</th>
          </tr>
        </thead>
        <tbody>${groupRows(cat)}</tbody>
      </table>
    </section>`
    )
    .join('')}
  <footer style="margin-top:32px;padding-top:14px;border-top:1px solid #cbd5e1;font-size:12px;color:#64748b;">
    &copy; 2026 Bhardwaj Plastiwood. All Rights Reserved. — Behind Ved Mandir, Keshav Nagar, Burari, Delhi 110084
  </footer>
</body>
</html>`;
}

export default function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<'All' | ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [showBrochureModal, setShowBrochureModal] = useState(false);
  const [isProductsMenuOpen, setIsProductsMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [shadeGroupFilter, setShadeGroupFilter] = useState<'All' | 'Plain Solid' | 'Prelam Wood-Grain'>('All');
  const [selectedShade, setSelectedShade] = useState<BoardShade>(BOARD_SHADES[5]); // Burma Teak default
  const [copiedCoords, setCopiedCoords] = useState(false);
  const [modalMediaMode, setModalMediaMode] = useState<'photo' | 'diagram'>('photo');
  const [activeModalImage, setActiveModalImage] = useState<string>('');
  const [estimatorOptionId, setEstimatorOptionId] = useState<string>('wall-louvers');
  const [estimatorArea, setEstimatorArea] = useState<number>(150);
  const [estimatorTier, setEstimatorTier] = useState<'standard' | 'premium' | 'exterior'>('premium');

  useEffect(() => {
    if (selectedProduct) {
      const productImages = CATALOG_IMAGES.products as Record<string, string>;
      setActiveModalImage(productImages[selectedProduct.id] || '');
      setModalMediaMode('photo');
    }
  }, [selectedProduct]);

  // Quote Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    customerType: 'Homeowner',
    productId: PRODUCTS[5].id, // WPC Door Frame default
    notes: '',
  });
  const [formError, setFormError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<InquiryRecord | null>(null);
  const [recentInquiries, setRecentInquiries] = useState<InquiryRecord[]>(() => {
    try {
      const saved = localStorage.getItem('bhardwaj_inquiries');
      return saved ? (JSON.parse(saved) as InquiryRecord[]) : [];
    } catch {
      return [];
    }
  });

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Hero Autoplay
  useEffect(() => {
    if (isHeroPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [isHeroPaused]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProductsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // ESC key handler for modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProduct(null);
        setShowBrochureModal(false);
        setIsProductsMenuOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock body scroll when modal open
  useEffect(() => {
    if (selectedProduct || showBrochureModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProduct, showBrochureModal]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat = categoryFilter === 'All' || product.category === categoryFilter;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        (product.menuLabel?.toLowerCase().includes(query) ?? false) ||
        product.category.toLowerCase().includes(query) ||
        product.thickness.toLowerCase().includes(query) ||
        product.shortDesc.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.applications.some((a) => a.toLowerCase().includes(query)) ||
        product.features.some((f) => f.toLowerCase().includes(query)) ||
        product.specs.some(
          (s) => s.label.toLowerCase().includes(query) || s.value.toLowerCase().includes(query)
        )
      );
    });
  }, [categoryFilter, searchQuery]);

  const activeEstimatorOption = useMemo(
    () => ESTIMATOR_OPTIONS.find((o) => o.id === estimatorOptionId) ?? ESTIMATOR_OPTIONS[0],
    [estimatorOptionId]
  );

  const clampedEstimatorArea = Math.max(
    activeEstimatorOption.minArea,
    Math.min(activeEstimatorOption.maxArea, Number.isFinite(estimatorArea) ? estimatorArea : activeEstimatorOption.defaultArea)
  );
  const activeTierConfig = activeEstimatorOption.tiers[estimatorTier];
  const estimateMinInr = Math.round(clampedEstimatorArea * activeTierConfig.minRate);
  const estimateMaxInr = Math.round(clampedEstimatorArea * activeTierConfig.maxRate);
  const estimatedPieceCount = Math.max(
    1,
    Math.ceil(clampedEstimatorArea / activeEstimatorOption.coveragePerUnit)
  );


  const scrollToSection = (id: string) => {
    setIsProductsMenuOpen(false);
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCategoryJump = (cat: 'All' | ProductCategory) => {
    setCategoryFilter(cat);
    setSearchQuery('');
    scrollToSection('products');
  };

  const handleEnquireProduct = (productId: string, presetCustomerType?: string, notePrefix?: string) => {
    setSelectedProduct(null);
    setFormData((prev) => ({
      ...prev,
      productId,
      customerType: presetCustomerType ?? prev.customerType,
      notes: notePrefix ?? prev.notes,
    }));
    setSubmittedRecord(null);
    scrollToSection('contact');
  };

  const visibleShades = useMemo(
    () =>
      shadeGroupFilter === 'All'
        ? BOARD_SHADES
        : BOARD_SHADES.filter((s) => s.group === shadeGroupFilter),
    [shadeGroupFilter]
  );

  const handleDownloadBrochure = () => {
    const html = buildBrochureHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Bhardwaj-Plastiwood-Product-Brochure-2026.html';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setFormError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }
    setFormError('');

    const product = PRODUCTS.find((p) => p.id === formData.productId);
    const record: InquiryRecord = {
      refId: `BP-${Math.floor(100000 + Math.random() * 900000)}`,
      name: trimmedName,
      phone: formData.phone.trim(),
      customerType: formData.customerType,
      productName: product ? `${product.name} (${product.thickness})` : 'General Inquiry',
      notes: formData.notes.trim(),
      createdAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };
    const updated = [record, ...recentInquiries].slice(0, 3);
    setRecentInquiries(updated);
    setSubmittedRecord(record);
    try {
      localStorage.setItem('bhardwaj_inquiries', JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  };

  const categoryCounts = useMemo(
    () => ({
      All: PRODUCTS.length,
      uPVC: PRODUCTS.filter((p) => p.category === 'uPVC').length,
      WPC: PRODUCTS.filter((p) => p.category === 'WPC').length,
      PVC: PRODUCTS.filter((p) => p.category === 'PVC').length,
    }),
    []
  );

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Preloader />
      {/* Top Utility Strip (non-sticky so mobile sticky height stays well under 15%) */}
      <div className="bg-[#0F291E] text-emerald-50 border-b border-emerald-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href="tel:+919811974609"
              className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>+91-9811974609</span>
            </a>
            <span aria-hidden="true" className="text-emerald-700 hidden sm:inline">
              |
            </span>
            <a
              href="tel:+918368370854"
              className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>+91-8368370854</span>
            </a>
            <span aria-hidden="true" className="text-emerald-700 hidden md:inline">
              |
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-emerald-100/90 whitespace-nowrap shrink-0">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>Keshav Nagar, Burari, Delhi 110084</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowBrochureModal(true)}
            className="inline-flex items-center gap-1.5 font-medium text-amber-300 hover:text-amber-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Product Brochure</span>
          </button>
        </div>
      </div>

      {/* Main Sticky Header — Clean 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#1B4332] whitespace-nowrap shrink-0"
          >
            Bhardwaj Plastiwood
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700">
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setIsProductsMenuOpen((v) => !v)}
                aria-expanded={isProductsMenuOpen}
                className="inline-flex items-center gap-1 py-2 hover:text-[#1B4332] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    isProductsMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isProductsMenuOpen && (
                <div className="absolute left-0 top-full mt-2 w-[620px] bg-white border border-slate-200 rounded-xl shadow-xl p-6 grid grid-cols-3 gap-6">
                  {(['uPVC', 'WPC', 'PVC'] as ProductCategory[]).map((cat) => (
                    <div key={cat}>
                      <button
                        type="button"
                        onClick={() => handleCategoryJump(cat)}
                        className="text-sm font-bold text-[#1B4332] hover:text-[#D97706] transition-colors mb-2.5 flex items-center justify-between w-full text-left cursor-pointer border-b border-slate-100 pb-1.5"
                      >
                        <span>{cat} Range</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <ul className="space-y-1.5">
                        {PRODUCTS.filter((p) => p.category === cat).map((prod) => (
                          <li key={prod.id}>
                            <button
                              type="button"
                              onClick={() => {
                                setIsProductsMenuOpen(false);
                                setSelectedProduct(prod);
                              }}
                              className="text-xs text-slate-600 hover:text-[#1B4332] text-left transition-colors leading-snug cursor-pointer"
                            >
                              {prod.menuLabel ?? prod.name}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('transformation')}
              className="hover:text-[#1B4332] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Transformation
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('service-areas')}
              className="hover:text-[#1B4332] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Service Areas
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('shades')}
              className="hover:text-[#1B4332] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Shades
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('estimator')}
              className="hover:text-[#1B4332] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Estimator
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('approvals')}
              className="hover:text-[#1B4332] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Approvals
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="hover:text-[#1B4332] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="hover:text-[#1B4332] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: Single Primary Action (+ mobile menu trigger) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#2D6A4F] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Get a Quote
            </button>
            <button
              type="button"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
            <div className="grid grid-cols-3 gap-2 pb-3 border-b border-slate-100">
              {(['uPVC', 'WPC', 'PVC'] as ProductCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryJump(cat)}
                  className="py-2 px-3 rounded-lg bg-slate-100 text-slate-900 text-xs font-semibold hover:bg-[#1B4332] hover:text-white transition-colors"
                >
                  {cat} Range
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => scrollToSection('products')}
              className="block w-full text-left py-2.5 text-sm font-medium text-slate-800 border-b border-slate-100"
            >
              All {PRODUCTS.length} Products
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('transformation')}
              className="block w-full text-left py-2.5 text-sm font-medium text-slate-800 border-b border-slate-100"
            >
              Before &amp; After Transformation
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('service-areas')}
              className="block w-full text-left py-2.5 text-sm font-medium text-slate-800 border-b border-slate-100"
            >
              Delhi NCR Service Areas
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('shades')}
              className="block w-full text-left py-2.5 text-sm font-medium text-slate-800 border-b border-slate-100"
            >
              Sheet &amp; Board Shades
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('estimator')}
              className="block w-full text-left py-2.5 text-sm font-medium text-slate-800 border-b border-slate-100"
            >
              Project Cost Estimator
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('approvals')}
              className="block w-full text-left py-2.5 text-sm font-medium text-slate-800 border-b border-slate-100"
            >
              Projects &amp; Approvals
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('why-plastiwood')}
              className="block w-full text-left py-2.5 text-sm font-medium text-slate-800 border-b border-slate-100"
            >
              Why Plastiwood
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left py-2.5 text-sm font-medium text-slate-800"
            >
              Contact &amp; Locations
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="w-full mt-2 py-3 text-sm font-semibold text-white bg-[#1B4332] rounded-lg"
            >
              Get a Quote
            </button>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* 2. Hero Banner Carousel (3 Slides) */}
        <section
          aria-label="Featured architectural solutions"
          onMouseEnter={() => setIsHeroPaused(true)}
          onMouseLeave={() => setIsHeroPaused(false)}
          className="relative bg-[#0F172A] overflow-hidden"
        >
          <div className="relative h-[540px] sm:h-[580px] lg:h-[620px] w-full">
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                aria-hidden={idx !== activeSlide}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  idx === activeSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <ResilientImage
                  src={slide.image}
                  alt={slide.imageAlt}
                  fallbackTitle={slide.title}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className="w-full h-full object-cover object-center"
                />
                {/* Measured high-contrast scrim */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F16]/90 via-[#0F172A]/68 to-[#0F172A]/25" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F16]/75 via-transparent to-transparent" />
              </div>
            ))}

            {/* Foreground content */}
            <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-amber-300 tracking-wide mb-3">
                  {currentSlide.kicker}
                </p>
                <h1 className="text-[clamp(2.1rem,4.4vw,3.7rem)] font-bold text-white leading-[1.08] tracking-tight text-balance mb-5">
                  {currentSlide.title}
                </h1>
                <p className="text-base sm:text-lg text-slate-100/92 leading-relaxed max-w-xl mb-6">
                  {currentSlide.subtitle}
                </p>

                {/* Clean unboxed metadata highlights */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-emerald-100/90 mb-8 font-mono tabular-nums">
                  {currentSlide.highlights.map((item, idx) => (
                    <React.Fragment key={item}>
                      <span>{item}</span>
                      {idx < currentSlide.highlights.length - 1 && (
                        <span aria-hidden="true" className="text-amber-400">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleCategoryJump(currentSlide.primaryFilter)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#D97706] hover:bg-[#B45309] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Explore Products</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFormData((prev) => ({
                        ...prev,
                        customerType: 'MES / Govt Contractor',
                      }));
                      scrollToSection('contact');
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/12 hover:bg-white/20 border border-white/30 backdrop-blur-sm rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Request Bulk / Contractor Quote</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="absolute bottom-6 left-0 right-0 z-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                <div className="flex items-center gap-2.5" role="tablist" aria-label="Hero slides">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeSlide}
                      aria-label={`Slide ${idx + 1}: ${slide.title}`}
                      onClick={() => setActiveSlide(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activeSlide
                          ? 'w-10 bg-amber-400'
                          : 'w-2.5 bg-white/45 hover:bg-white/75'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-xs font-mono text-white/80 tabular-nums">
                    0{activeSlide + 1} / 0{HERO_SLIDES.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous slide"
                    onClick={() =>
                      setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                    }
                    className="w-10 h-10 rounded-lg bg-white/12 hover:bg-white/25 border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next slide"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                    className="w-10 h-10 rounded-lg bg-white/12 hover:bg-white/25 border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 3-Pillar Division Strip below hero */}
          <div className="bg-[#1B4332] border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-emerald-800/80">
              <button
                type="button"
                onClick={() => handleCategoryJump('uPVC')}
                className="py-5 md:pr-6 text-left flex items-center justify-between gap-4 hover:bg-white/5 transition-colors cursor-pointer"
              >
                <div>
                  <p className="text-xs font-mono text-amber-300 tabular-nums">01 · {categoryCounts.uPVC} Systems</p>
                  <p className="text-base font-bold text-white mt-0.5">Bhardwaj uPVC Windows &amp; Doors</p>
                </div>
                <ArrowRight className="w-4 h-4 text-emerald-300 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => handleCategoryJump('WPC')}
                className="py-5 md:px-6 text-left flex items-center justify-between gap-4 hover:bg-white/5 transition-colors cursor-pointer"
              >
                <div>
                  <p className="text-xs font-mono text-amber-300 tabular-nums">02 · {categoryCounts.WPC} Systems</p>
                  <p className="text-base font-bold text-white mt-0.5">Bhardwaj WPC Frames, Doors &amp; Boards</p>
                </div>
                <ArrowRight className="w-4 h-4 text-emerald-300 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => handleCategoryJump('PVC')}
                className="py-5 md:pl-6 text-left flex items-center justify-between gap-4 hover:bg-white/5 transition-colors cursor-pointer"
              >
                <div>
                  <p className="text-xs font-mono text-amber-300 tabular-nums">03 · {categoryCounts.PVC} Systems</p>
                  <p className="text-base font-bold text-white mt-0.5">PVC Wall Panels, Doors &amp; Kitchens</p>
                </div>
                <ArrowRight className="w-4 h-4 text-emerald-300 shrink-0" />
              </button>
            </div>
          </div>
        </section>

        {/* 1a. Interactive Before & After Transformation Section (second on page, right after hero) */}
        <BeforeAfterSlider />

        {/* 3. Interactive Product Catalog (3-Pillar Architecture) */}
        <section id="products" className="py-20 bg-[#F8FAFC] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section heading */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#B45309] mb-2">
                  Architectural Product Catalog
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
                  Complete uPVC, WPC &amp; PVC Building Solutions
                </h2>
                <p className="text-slate-600 mt-3 text-base leading-relaxed">
                  Proven quality profiles, solid door frames, CNC routed doors, waterproof boards,
                  and modular interior systems priced directly from our Burari facility.
                </p>
              </div>

              <div className="text-sm text-slate-600 font-mono tabular-nums whitespace-nowrap shrink-0">
                Showing {filteredProducts.length} of {PRODUCTS.length} products
              </div>
            </div>

            {/* Filter Controls & Live Search Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-slate-200 mb-10">
              <div
                role="tablist"
                aria-label="Filter products by material category"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-lg self-start"
              >
                {(['All', 'uPVC', 'WPC', 'PVC'] as const).map((tab) => {
                  const isActive = categoryFilter === tab;
                  const label =
                    tab === 'All' ? 'All Products' : `${tab} Range`;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setCategoryFilter(tab)}
                      className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#1B4332] text-white shadow-sm'
                          : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
                      }`}
                    >
                      <span>{label}</span>
                      <span
                        className={`ml-1.5 font-mono text-xs tabular-nums ${
                          isActive ? 'text-amber-300' : 'text-slate-500'
                        }`}
                      >
                        {categoryCounts[tab]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search chaukhat, sliding, CNC, kitchen..."
                  aria-label="Search products"
                  className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
                <p className="text-lg font-semibold text-slate-900">
                  No matching products found
                </p>
                <p className="text-sm text-slate-600 mt-2">
                  Try another search keyword or switch back to all categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategoryFilter('All');
                    setSearchQuery('');
                  }}
                  className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] rounded-lg hover:bg-[#2D6A4F] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-[#1B4332]/45 transition-colors duration-200"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="text-left block w-full cursor-pointer border-b border-slate-200/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1B4332]"
                      aria-label={`View specifications for ${product.name}`}
                    >
                      <ProductMedia
                        src={(CATALOG_IMAGES.products as Record<string, string>)[product.id]}
                        alt={product.name}
                        diagramType={product.diagramType}
                        category={product.category}
                        compact
                      />
                    </button>

                    <div className="p-5 flex flex-col flex-1">
                      {/* Clean unboxed metadata kicker */}
                      <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-2">
                        <span
                          className={
                            product.category === 'uPVC'
                              ? 'text-slate-800 font-semibold'
                              : product.category === 'WPC'
                              ? 'text-[#B45309] font-semibold'
                              : 'text-[#1B4332] font-semibold'
                          }
                        >
                          {product.category} Range
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums text-slate-600">
                          {product.thickness}
                        </span>
                      </div>

                      <h3 className="font-display text-base font-bold text-slate-900 leading-snug mb-2">
                        {product.name}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-2">
                        {product.shortDesc}
                      </p>

                      <ul className="space-y-1.5 text-xs text-slate-700 mb-5 flex-1">
                        {product.features.slice(0, 2).map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#1B4332] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-4 border-t border-slate-100 flex items-center gap-2 mt-auto">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="flex-1 py-2 px-3 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                        >
                          View Specifications
                        </button>
                        <button
                          type="button"
                          onClick={() => handleEnquireProduct(product.id)}
                          className="py-2 px-3.5 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#2D6A4F] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          Enquire Now
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Interactive Sheet & Board Color Shade Card (Rajshri Plastiwood Inspired Palette) */}
        <section id="shades" className="py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#B45309] mb-2">
                  Standard &amp; Prelam Shade Palette
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
                  WPC &amp; PVC Sheet and Board Finishes
                </h2>
                <p className="text-slate-600 mt-3 text-base leading-relaxed">
                  Inspired by proven industrial Plastiwood shade lines — available in silky-matte
                  plain solid boards, paintable raw ivory cores, and prelam wood-grain textures.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter sheet and board shades"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
              >
                {(['All', 'Plain Solid', 'Prelam Wood-Grain'] as const).map((grp) => {
                  const active = shadeGroupFilter === grp;
                  return (
                    <button
                      key={grp}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setShadeGroupFilter(grp)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#1B4332] text-white shadow-sm'
                          : 'text-slate-700 hover:text-slate-900 hover:bg-white/70'
                      }`}
                    >
                      {grp === 'All' ? 'All Shades' : grp}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left: Real Swatch Photography + Selected Sample Detail */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3]">
                  <ResilientImage
                    src="/src/assets/images/board_shades_display_1798133151570.jpg"
                    alt="Fanned WPC and PVC board color swatches in white, ivory, teak, walnut, golden pine, brown, and slate grey"
                    fallbackTitle="WPC & PVC Board Shade Samples"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* Live Selected Shade Card */}
                <div className="flex-1 bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-24 h-24 rounded-xl shrink-0 border border-black/10 shadow-inner ${
                        selectedShade.group === 'Prelam Wood-Grain' ? 'swatch-grain' : 'swatch-matte'
                      }`}
                      style={{
                        backgroundColor: selectedShade.hex,
                        boxShadow: `inset 0 -5px 0 ${selectedShade.edgeHex}`,
                      }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 font-medium">
                        {selectedShade.group}
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span className="font-mono tabular-nums">{selectedShade.thicknesses}</span>
                      </p>
                      <h3 className="font-display text-lg font-bold text-slate-900 mt-0.5">
                        {selectedShade.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {selectedShade.finish} — {selectedShade.bestFor}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-200">
                    <span className="text-xs text-slate-500 font-mono">
                      Plain · Printed · Prelam · Embossed
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleEnquireProduct(
                          selectedShade.recommendedProductId,
                          undefined,
                          `Preferred Finish / Shade: ${selectedShade.name} (${selectedShade.finish}, ${selectedShade.thicknesses}). Please share availability and per-sq.ft rate.`
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#2D6A4F] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Request Shade Sample</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Interactive Swatch Grid */}
              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-5 gap-4 content-start">
                {visibleShades.map((shade) => {
                  const isSelected = selectedShade.id === shade.id;
                  return (
                    <button
                      key={shade.id}
                      type="button"
                      onClick={() => setSelectedShade(shade)}
                      aria-pressed={isSelected}
                      className={`group text-left rounded-xl border p-2.5 transition-all cursor-pointer flex flex-col ${
                        isSelected
                          ? 'border-[#1B4332] bg-[#E7F1EC]/40 ring-2 ring-[#1B4332]/20'
                          : 'border-slate-200 bg-white hover:border-slate-400'
                      }`}
                    >
                      <div
                        className={`w-full aspect-square rounded-lg mb-2.5 border border-black/10 transition-transform duration-200 group-hover:scale-[1.02] ${
                          shade.group === 'Prelam Wood-Grain' ? 'swatch-grain' : 'swatch-matte'
                        }`}
                        style={{
                          backgroundColor: shade.hex,
                          boxShadow: `inset 0 -6px 0 ${shade.edgeHex}`,
                        }}
                      />
                      <span className="font-display text-xs font-bold text-slate-900 leading-snug">
                        {shade.name}
                      </span>
                      <span className="text-[11px] text-slate-500 mt-0.5 leading-tight">
                        {shade.group === 'Plain Solid' ? 'Plain Solid' : 'Wood-Grain'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Institutional & Government Enlistment / Approvals Strip */}
        <section id="approvals" className="py-20 bg-[#F8FAFC] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-14">
              <div className="lg:col-span-5">
                <p className="text-sm font-semibold text-[#B45309] mb-2">
                  Institutional Readiness &amp; Tender Supply
                </p>
                <h2 className="text-3xl font-bold text-slate-900 tracking-tight text-balance">
                  Trusted Specification Standard for Public &amp; Private Builds
                </h2>
                <p className="text-slate-600 mt-4 leading-relaxed">
                  Our WPC, uPVC, and PVC architectural products are engineered to match technical
                  parameters required by government engineering departments, housing boards, and
                  large-scale Delhi NCR contractors.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 border border-slate-200 rounded-xl overflow-hidden divide-x divide-y divide-slate-200 bg-[#F8FAFC]">
                {APPROVALS.map((dept) => (
                  <div
                    key={dept.code}
                    className="p-6 flex flex-col justify-center bg-white hover:bg-[#F8FAFC] transition-colors"
                  >
                    <span className="font-display text-xl font-extrabold text-[#1B4332] tracking-tight">
                      {dept.code}
                    </span>
                    <span className="text-xs text-slate-600 mt-1 leading-snug">
                      {dept.full}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 5 Quality Performance Standards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-10 border-t border-slate-200">
              {QUALITY_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex flex-col">
                    <div className="w-10 h-10 rounded-lg bg-[#E7F1EC] text-[#1B4332] flex items-center justify-center mb-3.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-sm font-bold text-slate-900 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Plastiwood Comparison Section */}
        <section id="why-plastiwood" className="py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-semibold text-[#B45309] mb-2">
                Material Performance Comparison
              </p>
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight text-balance">
                Why Choose Bhardwaj Plastiwood Over Conventional Timber &amp; Plywood
              </h2>
              <p className="text-slate-600 mt-3 text-base leading-relaxed">
                Designed specifically for North Indian humidity swings, hard-water washrooms, and
                high-traffic commercial openings without recurring repair costs.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                    <th className="py-4 px-6 w-[30%]">Performance Parameter</th>
                    <th className="py-4 px-6 w-[38%] text-[#1B4332] bg-[#E7F1EC]/55">
                      Bhardwaj WPC / uPVC / PVC
                    </th>
                    <th className="py-4 px-6 w-[32%] text-slate-600">
                      Traditional Wood &amp; Plywood
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.property} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-4 px-6 font-semibold text-slate-900">
                        {row.property}
                      </td>
                      <td className="py-4 px-6 text-[#0F291E] font-medium bg-[#E7F1EC]/30">
                        <span className="inline-flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" />
                          <span>{row.plastiwood}</span>
                        </span>
                      </td>
                      <td className="py-4 px-6 text-slate-600">
                        {row.timber}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 4b. Interactive Project Cost Estimator (INR) */}
        <section id="estimator" className="py-20 bg-[#F8FAFC] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-semibold text-[#B45309] mb-2">
                Budget Planning Tool
              </p>
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight text-balance">
                Project Cost Estimator (INR)
              </h2>
              <p className="text-slate-600 mt-3 text-base leading-relaxed">
                Get an indicative material estimate for WPC/PVC wall louvers, boards, doors, or
                uPVC windows before requesting your final site quotation.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Controls */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6">
                <div>
                  <label
                    htmlFor="estimator-product"
                    className="block text-sm font-semibold text-slate-900 mb-2"
                  >
                    Product Line
                  </label>
                  <select
                    id="estimator-product"
                    value={estimatorOptionId}
                    onChange={(e) => {
                      const next = ESTIMATOR_OPTIONS.find((o) => o.id === e.target.value);
                      if (next) {
                        setEstimatorOptionId(next.id);
                        setEstimatorArea(next.defaultArea);
                      }
                    }}
                    className="w-full px-4 py-3 text-sm font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332]"
                  >
                    {ESTIMATOR_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-slate-900 mb-2">
                    Grade / Finish
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(['standard', 'premium', 'exterior'] as const).map((tierKey) => {
                      const tier = activeEstimatorOption.tiers[tierKey];
                      const active = estimatorTier === tierKey;
                      return (
                        <button
                          key={tierKey}
                          type="button"
                          onClick={() => setEstimatorTier(tierKey)}
                          className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#1B4332] bg-[#E7F1EC]/60 text-slate-900'
                              : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                          }`}
                        >
                          <div className="text-sm font-bold text-slate-900 leading-snug">
                            {tier.label}
                          </div>
                          <div className="text-xs text-slate-500 mt-1 leading-snug">
                            {tier.desc}
                          </div>
                          <div className="text-xs font-mono font-semibold text-[#1B4332] mt-2 tabular-nums">
                            ₹{tier.minRate}–₹{tier.maxRate}/sq.ft.
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <label
                      htmlFor="estimator-area-input"
                      className="text-sm font-semibold text-slate-900"
                    >
                      {activeEstimatorOption.unitLabel}
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        id="estimator-area-input"
                        type="number"
                        min={activeEstimatorOption.minArea}
                        max={activeEstimatorOption.maxArea}
                        value={estimatorArea}
                        onChange={(e) => {
                          const parsed = Number(e.target.value);
                          setEstimatorArea(Number.isNaN(parsed) ? activeEstimatorOption.minArea : parsed);
                        }}
                        className="w-24 px-3 py-1.5 text-sm font-mono font-semibold text-right border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332] tabular-nums"
                      />
                      <span className="text-xs font-medium text-slate-500">sq. ft.</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={activeEstimatorOption.minArea}
                    max={activeEstimatorOption.maxArea}
                    step={10}
                    value={clampedEstimatorArea}
                    onChange={(e) => setEstimatorArea(Number(e.target.value))}
                    className="w-full accent-[#1B4332] cursor-pointer"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 mt-3">
                    <span className="text-xs text-slate-500">Quick sizes:</span>
                    <div className="flex flex-wrap gap-2">
                      {[100, 150, 250, 500].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setEstimatorArea(preset)}
                          className={`px-3 py-1 text-xs font-semibold rounded-md border transition-colors cursor-pointer tabular-nums ${
                            clampedEstimatorArea === preset
                              ? 'border-[#1B4332] bg-[#1B4332] text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {preset} sq.ft.
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Result Summary */}
              <div className="lg:col-span-5 bg-[#1B4332] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300 uppercase tracking-wider mb-3">
                    <Calculator className="w-4 h-4" />
                    <span>Indicative Material Estimate</span>
                  </div>
                  <div className="text-sm text-emerald-100 mb-1">
                    {activeTierConfig.label} · {clampedEstimatorArea.toLocaleString('en-IN')} sq. ft.
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold tracking-tight font-display text-white tabular-nums mt-2">
                    ₹{estimateMinInr.toLocaleString('en-IN')} – ₹{estimateMaxInr.toLocaleString('en-IN')}
                  </div>
                  <p className="text-xs text-emerald-100/85 mt-3 leading-relaxed">
                    Approximate material cost in INR before GST, trim accessories, and site
                    installation. Bulk contractor orders qualify for factory-direct slabs.
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-xs text-emerald-200">Approx. Quantity</div>
                      <div className="font-bold text-white mt-0.5 tabular-nums">
                        {estimatedPieceCount} {activeEstimatorOption.pieceName}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-emerald-200">Rate Band</div>
                      <div className="font-bold text-white mt-0.5 tabular-nums">
                        ₹{activeTierConfig.minRate} – ₹{activeTierConfig.maxRate} / sq. ft.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      handleEnquireProduct(
                        activeTierConfig.productId,
                        undefined,
                        `Estimate request for ${activeEstimatorOption.label} (${activeTierConfig.label}) — approx. ${clampedEstimatorArea} sq. ft. (est. ₹${estimateMinInr.toLocaleString('en-IN')}–₹${estimateMaxInr.toLocaleString('en-IN')}).`
                      )
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F291E] bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Request Exact Site Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={`https://wa.me/918368370854?text=${encodeURIComponent(
                      `Hello Bhardwaj Plastiwood, I used the estimator for ${activeEstimatorOption.label} (${activeTierConfig.label}) for approx. ${clampedEstimatorArea} sq. ft. (est. ₹${estimateMinInr.toLocaleString('en-IN')}–₹${estimateMaxInr.toLocaleString('en-IN')}). Please share the exact rate.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-white/25 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-amber-300" />
                    <span>Send Estimate on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4c. Rate Card (updated 30 Dec 2026) */}
        <section id="rates" className="py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-semibold text-[#B45309] mb-2">Rates benchmarked on Rajshri Plastiwood (IndiaMART) + 20% · 30 Dec 2026</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">Panel Door, Panelling, Louver &amp; uPVC Window Rates</h2>
              <p className="text-slate-600 mt-3 text-base leading-relaxed">Factory-direct Delhi NCR rates, benchmarked on Rajshri Plastiwood's IndiaMART listings plus 20%. uPVC window rates vary by size and glass variant; louvers are priced per piece (standard fluted piece ≈ 5 sq.ft.). Call or WhatsApp <a href="tel:+918368370854" className="font-semibold text-[#1B4332] underline">+91-8368370854</a> for your exact size quote.</p>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead><tr className="bg-[#1B4332] text-white"><th className="py-3 px-5 font-semibold">Product</th><th className="py-3 px-5 font-semibold">Rate</th><th className="py-3 px-5 font-semibold">Unit</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    ['Solid Panel Door — Ivory / Plain', '₹420', 'per sq.ft. (≈₹4,521/sq.m.)'],
                    ['Prelam Solid Panel Door', '₹480', 'per sq.ft. (≈₹5,167/sq.m.)'],
                    ['Brown / Wood-Colour Solid Panel Door', '₹540', 'per sq.ft. (≈₹5,812/sq.m.)'],
                    ['Flush / Hot-Press & Moulded Solid WPC Door', '₹480 – ₹600', 'per sq.ft.'],
                    ['Solid Wall Panelling / PVC Ceiling Sheet (5mm)', '₹300', 'per sq.ft. (≈₹3,229/sq.m.)'],
                    ['Acoustic Wall Panelling & False Ceiling', '₹360', 'per sq.ft. (≈₹3,875/sq.m.)'],
                    ['WPC / PVC Louvers', '₹480', 'per piece (≈₹97/sq.ft.)'],
                    ['uPVC Windows — Openable / 2-Track Sliding', '₹360 – ₹600', 'per sq.ft.'],
                    ['uPVC Windows — 3-Track, Glass & Casement', '₹600 – ₹1,200', 'per sq.ft.'],
                  ].map((r) => (
                    <tr key={r[0]} className="bg-white hover:bg-[#F8FAFC]">
                      <td className="py-3 px-5 font-medium text-slate-900">{r[0]}</td>
                      <td className="py-3 px-5 font-bold text-[#1B4332] tabular-nums">{r[1]}</td>
                      <td className="py-3 px-5 text-slate-600">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 mt-3">Rates are indicative material rates before GST/installation unless quoted otherwise, benchmarked on Rajshri Plastiwood's IndiaMART listings + 20% (1 sq.m. = 10.764 sq.ft.).</p>
            <a href={`https://wa.me/918368370854?text=${encodeURIComponent('Hello Bhardwaj Plastiwood, please share exact rate for my size. I saw rates: Solid Panel Door ₹420/sqft, Prelam Panel Door ₹480/sqft, Brown/Wood Panel Door ₹540/sqft, Flush/Moulded WPC Door ₹480-600/sqft, Solid Wall Panelling ₹300/sqft, Acoustic Panelling ₹360/sqft, Louvers ₹480/piece, uPVC Windows ₹360-1200/sqft.')}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-5 px-5 py-3 rounded-lg bg-[#1B4332] text-white font-semibold hover:bg-[#0F291E]"><MessageCircle className="w-4 h-4" /> Get exact rate on WhatsApp (+91-8368370854)</a>
          </div>
        </section>

        {/* 5. Featured Projects Showcase */}
        <section id="projects" className="py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#B45309] mb-2">
                  Delhi NCR Installations
                </p>
                <h2 className="text-3xl font-bold text-slate-900 tracking-tight text-balance">
                  Featured Residential, Commercial &amp; Contractor Projects
                </h2>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4332] hover:text-[#B45309] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Discuss your site requirements</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-slate-300 transition-colors"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                      <span className="font-semibold text-[#1B4332]">{project.sector}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 leading-snug mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-[#B45309] mb-3 tabular-nums">
                      {project.scope}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">
                      {project.description}
                    </p>
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-xs text-slate-600 truncate">
                        {project.productsUsed}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleEnquireProduct(project.recommendedProductId)}
                        className="text-xs font-semibold text-[#1B4332] hover:text-[#B45309] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Request similar quote
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Service Areas — Delhi NCR (local SEO) */}
        <section id="service-areas" className="py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-semibold text-[#B45309] mb-2">Factory in Burari, Delhi — Supply Across Delhi NCR</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
                WPC Doors, uPVC Windows &amp; PVC Solutions in Delhi NCR
              </h2>
              <p className="text-slate-600 mt-3 text-base leading-relaxed">
                Bhardwaj Plastiwood manufactures and supplies 100% waterproof, termite-proof WPC doors and frames,
                precision uPVC windows and doors, PVC wall panels, false ceilings and modular kitchens to homeowners,
                builders, architects and institutional contractors across Delhi, Noida, Gurgaon, Ghaziabad and Faridabad.
                Free site measurement support is available across Delhi NCR — call{' '}
                <a href="tel:+919811974609" className="font-semibold text-[#1B4332] underline">+91-9811974609</a> or{' '}
                <a href="tel:+918368370854" className="font-semibold text-[#1B4332] underline">+91-8368370854</a> for a quote.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { city: 'Delhi', title: 'WPC Doors & uPVC Windows in Delhi', text: 'Factory outlet in Burari (Keshav Nagar): WPC chaukhat frames, doors, jali, wall panels and modular kitchens with site measurement in all Delhi areas.' },
                { city: 'Noida', title: 'uPVC Windows & WPC Doors in Noida', text: '2, 2.5 and 3-track uPVC sliding windows, casement windows and WPC doors supplied for homes and projects in Noida & Greater Noida.' },
                { city: 'Gurgaon', title: 'uPVC Windows & PVC Panels in Gurgaon', text: 'Sound-insulating uPVC windows, waterproof PVC wall paneling and modular kitchens for Gurgaon homes, offices and builder projects.' },
                { city: 'Ghaziabad', title: 'WPC Doors & Frames in Ghaziabad', text: 'Termite-proof WPC door frames (chaukhat), solid and CNC doors, plus uPVC windows delivered across Ghaziabad and Vasundhara.' },
                { city: 'Faridabad', title: 'PVC & WPC Solutions in Faridabad', text: 'PVC sheets, wall paneling, false ceilings and WPC louvers for residential and institutional sites in Faridabad.' },
              ].map((a) => (
                <article key={a.city} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                  <h3 className="font-display text-base font-bold text-slate-900">{a.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{a.text}</p>
                  <a href="tel:+918368370854" className="inline-block mt-3 text-sm font-semibold text-[#B45309]">
                    Call for {a.city} quote →
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Interactive "Get In Touch / Quick Quote" Section */}
        <section id="contact" className="py-20 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-semibold text-[#B45309] mb-2">
                Direct Factory &amp; Showroom Inquiry
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
                Get a Quick Quote or Technical Consultation
              </h2>
              <p className="text-slate-600 mt-3 text-base leading-relaxed">
                Share your product list, site dimensions, or tender schedule for competitive
                direct pricing from Burari, Delhi.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Interactive Inquiry Form */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
                {submittedRecord ? (
                  <div className="py-4">
                    <div className="w-12 h-12 rounded-xl bg-[#E7F1EC] text-[#1B4332] flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-slate-900">
                      Quote Request Recorded
                    </h3>
                    <p className="text-sm text-slate-600 mt-2">
                      Thank you, <span className="font-semibold text-slate-900">{submittedRecord.name}</span>.
                      Your reference is{' '}
                      <span className="font-mono font-semibold text-[#1B4332] tabular-nums">
                        {submittedRecord.refId}
                      </span>
                      . To receive an immediate rate estimate, send this summary on WhatsApp or call
                      Surender / Vikas Bhardwaj directly.
                    </p>

                    <div className="mt-6 bg-[#F8FAFC] border border-slate-200 rounded-lg p-5 space-y-2 text-sm">
                      <div className="flex justify-between gap-4">
                        <span className="text-slate-500">Customer Type</span>
                        <span className="font-medium text-slate-900">{submittedRecord.customerType}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-slate-500">Selected Product</span>
                        <span className="font-medium text-slate-900 text-right">{submittedRecord.productName}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-slate-500">Callback Number</span>
                        <span className="font-mono font-medium text-slate-900 tabular-nums">{submittedRecord.phone}</span>
                      </div>
                      {submittedRecord.notes && (
                        <div className="pt-2 border-t border-slate-200 text-slate-700">
                          <span className="text-xs text-slate-500 block mb-1">Quantity / Size Notes</span>
                          {submittedRecord.notes}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={`https://wa.me/918368370854?text=${encodeURIComponent(
                          `Hello Bhardwaj Plastiwood (Ref ${submittedRecord.refId}),\nName: ${submittedRecord.name}\nType: ${submittedRecord.customerType}\nProduct: ${submittedRecord.productName}\nPhone: ${submittedRecord.phone}\nNotes: ${submittedRecord.notes || 'Please share rate list and availability.'}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#2D6A4F] rounded-lg transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedRecord(null);
                          setFormData((prev) => ({ ...prev, notes: '' }));
                        }}
                        className="px-5 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleQuoteSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="quote-name"
                          className="block text-sm font-medium text-slate-800 mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="quote-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Rajesh Sharma"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="quote-phone"
                          className="block text-sm font-medium text-slate-800 mb-1.5"
                        >
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          id="quote-phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98XXXXXXXX"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332] font-mono tabular-nums"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="quote-type"
                          className="block text-sm font-medium text-slate-800 mb-1.5"
                        >
                          Customer Type
                        </label>
                        <select
                          id="quote-type"
                          value={formData.customerType}
                          onChange={(e) =>
                            setFormData({ ...formData, customerType: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332]"
                        >
                          <option value="Homeowner">Homeowner</option>
                          <option value="Architect / Interior Designer">Architect / Interior Designer</option>
                          <option value="MES / Govt Contractor">MES / Govt Contractor</option>
                          <option value="Dealer / Distributor">Dealer / Distributor</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="quote-product"
                          className="block text-sm font-medium text-slate-800 mb-1.5"
                        >
                          Product Required
                        </label>
                        <select
                          id="quote-product"
                          value={formData.productId}
                          onChange={(e) =>
                            setFormData({ ...formData, productId: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332]"
                        >
                          {(['uPVC', 'WPC', 'PVC'] as ProductCategory[]).map((cat) => (
                            <optgroup key={cat} label={`${cat} Range`}>
                              {PRODUCTS.filter((p) => p.category === cat).map((prod) => (
                                <option key={prod.id} value={prod.id}>
                                  {prod.name} ({prod.thickness})
                                </option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-notes"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Quantity, Sizes &amp; Site Location Notes
                      </label>
                      <textarea
                        id="quote-notes"
                        rows={4}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Share approximate sizes, door/window count, required thickness, or delivery site (e.g., 12 WPC Chaukhat frames 5×2.5 inch in Rohini)."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332]"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
                        {formError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#2D6A4F] rounded-lg transition-colors cursor-pointer"
                      >
                        <span>Request Best Price Quote</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <span className="text-xs text-slate-500">
                        Response typically within business hours.
                      </span>
                    </div>
                  </form>
                )}

                {recentInquiries.length > 0 && !submittedRecord && (
                  <div className="mt-8 pt-6 border-t border-slate-100">
                    <p className="text-xs font-semibold text-slate-600 mb-3">
                      Recent Saved Inquiries on This Device
                    </p>
                    <div className="space-y-2">
                      {recentInquiries.map((rec) => (
                        <div
                          key={rec.refId}
                          className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 bg-slate-50 px-3.5 py-2 rounded-lg border border-slate-200/70"
                        >
                          <span>
                            <span className="font-mono font-semibold text-[#1B4332]">{rec.refId}</span>
                            <span aria-hidden="true" className="mx-1.5">·</span>
                            <span>{rec.productName}</span>
                          </span>
                          <span className="tabular-nums text-slate-500">{rec.createdAt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right: Contact Cards, Addresses & Interactive Burari Location Card */}
              <div className="lg:col-span-5 space-y-5">
                {/* Direct Contacts */}
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Direct Sales &amp; Project Contacts
                  </h3>
                  <div className="divide-y divide-slate-100">
                    {CONTACT_PEOPLE.map((person) => (
                      <div key={person.phoneRaw} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-bold text-slate-900">{person.name}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{person.role}</p>
                          <p className="text-sm font-mono font-semibold text-[#1B4332] mt-1 tabular-nums">
                            {person.phoneDisplay}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <a
                            href={`tel:+${person.phoneRaw}`}
                            aria-label={`Call ${person.name}`}
                            className="w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-[#1B4332] hover:text-white hover:border-[#1B4332] flex items-center justify-center transition-colors"
                          >
                            <Phone className="w-4 h-4" />
                          </a>
                          <a
                            href={`https://wa.me/${person.phoneRaw}?text=${encodeURIComponent(
                              'Hello Bhardwaj Plastiwood, I would like to enquire about WPC / uPVC / PVC products.'
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp ${person.name}`}
                            className="w-10 h-10 rounded-lg bg-[#1B4332] text-white hover:bg-[#2D6A4F] flex items-center justify-center transition-colors"
                          >
                            <MessageCircle className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Keshav Nagar Location & Embedded Map Card */}
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50">
                    <span className="text-xs font-bold text-[#1B4332] inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#B45309]" />
                      <span>Keshav Nagar Map Location</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (navigator.clipboard) {
                          navigator.clipboard.writeText(PRIMARY_LOCATION.coordinates).catch(() => {});
                        }
                        setCopiedCoords(true);
                        window.setTimeout(() => setCopiedCoords(false), 2000);
                      }}
                      className="text-[11px] font-semibold text-[#1B4332] hover:text-[#B45309] transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                    >
                      {copiedCoords ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <span>Copy GPS</span>
                      )}
                    </button>
                  </div>

                  {/* Embedded Google Map pinned to exact coordinates */}
                  <div className="relative h-64 bg-[#eef2f0] border-b border-slate-200 overflow-hidden">
                    <iframe
                      title="Bhardwaj Plastiwood Location Map — Behind Ved Mandir, Keshav Nagar, Burari, Delhi 110084"
                      src={PRIMARY_LOCATION.embedUrl}
                      className="w-full h-full border-0 relative z-10"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>

                  <div className="p-5 space-y-3">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{PRIMARY_LOCATION.title}</p>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1">
                        {PRIMARY_LOCATION.address}
                      </p>
                      <p className="text-[11px] font-mono text-slate-600 mt-1.5 tabular-nums break-all">
                        {PRIMARY_LOCATION.coordinates}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <Clock className="w-3.5 h-3.5 text-[#1B4332] shrink-0" />
                      <span>{PRIMARY_LOCATION.hours}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <a
                        href={PRIMARY_LOCATION.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4332] hover:text-[#B45309] transition-colors"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>Open in Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <a
                        href={PRIMARY_LOCATION.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#1B4332] transition-colors"
                      >
                        <span>Get Directions</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Dark Architectural Footer */}
      <footer className="bg-[#0F291E] text-emerald-50 border-t border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-emerald-900/90">
            <div>
              <p className="font-display text-xl font-extrabold text-white tracking-tight">
                Bhardwaj Plastiwood
              </p>
              <p className="text-xs text-amber-300 mt-1.5 font-medium">
                Bhardwaj WPC &amp; Bhardwaj uPVC
              </p>
              <p className="text-sm text-emerald-100/80 leading-relaxed mt-4">
                Proven quality WPC, uPVC &amp; PVC architectural solutions at the best price for
                homeowners, architects, builders, and institutional contractors.
              </p>
              <div className="flex items-center gap-2.5 mt-5">
                <a
                  href="tel:+919811974609"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>
                <a
                  href="https://wa.me/918368370854?text=Hello%20Bhardwaj%20Plastiwood%2C%20I%20need%20a%20quote."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#D97706] hover:bg-[#B45309] text-white rounded-lg transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-white mb-4">Product Divisions</h3>
              <ul className="space-y-2.5 text-sm text-emerald-100/80">
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategoryJump('uPVC')}
                    className="hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    uPVC Windows &amp; Doors ({categoryCounts.uPVC})
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategoryJump('WPC')}
                    className="hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    WPC Frames, Doors &amp; Sheets ({categoryCounts.WPC})
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategoryJump('PVC')}
                    className="hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    PVC Panels, Doors &amp; Kitchens ({categoryCounts.PVC})
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('shades')}
                    className="hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    Sheet &amp; Board Shades
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setShowBrochureModal(true)}
                    className="hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    Product Brochure
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-white mb-4">Location</h3>
              <div className="space-y-3 text-xs text-emerald-100/80 leading-relaxed">
                <div>
                  <p className="font-semibold text-white mb-1">Bhardwaj Plastiwood</p>
                  <p>Behind Ved Mandir, Keshav Nagar, Burari, Delhi 110084</p>
                  <p className="text-[11px] font-mono text-emerald-200/80 mt-1 tabular-nums break-all">
                    {PRIMARY_LOCATION.coordinates}
                  </p>
                </div>
                <a
                  href={PRIMARY_LOCATION.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>Open Map Pin</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-white mb-4">Contact Directory</h3>
              <ul className="space-y-3 text-sm text-emerald-100/85">
                <li>
                  <p className="text-xs text-emerald-200/75">Surender Bhardwaj</p>
                  <a
                    href="tel:+919811974609"
                    className="font-mono font-semibold text-white hover:text-amber-300 transition-colors tabular-nums"
                  >
                    +91-9811974609
                  </a>
                </li>
                <li>
                  <p className="text-xs text-emerald-200/75">Vikas Bhardwaj</p>
                  <a
                    href="tel:+918368370854"
                    className="font-mono font-semibold text-white hover:text-amber-300 transition-colors tabular-nums"
                  >
                    +91-8368370854
                  </a>
                </li>
                <li className="text-xs text-emerald-200/75 pt-1">
                  Serving Delhi NCR &amp; MES / CPWD / PWD / DDA / Railways contractors.
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/75">
            <p>© 2026 Bhardwaj Plastiwood. All Rights Reserved.</p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('approvals')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Approvals
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Get a Quote
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Product Specification Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {selectedProduct.division}
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{selectedProduct.category} Range</span>
                </p>
                <h2
                  id="product-modal-title"
                  className="font-display text-xl font-bold text-slate-900"
                >
                  {selectedProduct.name}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close specifications modal"
                onClick={() => setSelectedProduct(null)}
                className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-5 space-y-4">
                <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setModalMediaMode('photo')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      modalMediaMode === 'photo'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Catalog Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalMediaMode('diagram')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      modalMediaMode === 'diagram'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    CAD Diagram
                  </button>
                </div>

                {modalMediaMode === 'photo' ? (
                  <ProductMedia
                    src={
                      activeModalImage ||
                      (CATALOG_IMAGES.products as Record<string, string>)[selectedProduct.id]
                    }
                    alt={selectedProduct.name}
                    diagramType={selectedProduct.diagramType}
                    category={selectedProduct.category}
                  />
                ) : (
                  <ProductDiagram
                    type={selectedProduct.diagramType}
                    category={selectedProduct.category}
                  />
                )}

                {(
                  (
                    CATALOG_IMAGES.variants as Record<
                      string,
                      Array<{ label: string; url: string }>
                    >
                  )[selectedProduct.id] ?? []
                ).length > 0 && (
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      CATALOG_IMAGES.variants as Record<
                        string,
                        Array<{ label: string; url: string }>
                      >
                    )[selectedProduct.id].map((variant) => {
                      const isActive =
                        modalMediaMode === 'photo' && activeModalImage === variant.url;
                      return (
                        <button
                          key={variant.url}
                          type="button"
                          onClick={() => {
                            setModalMediaMode('photo');
                            setActiveModalImage(variant.url);
                          }}
                          className={`rounded-lg overflow-hidden border text-left transition-colors cursor-pointer ${
                            isActive
                              ? 'border-[#1B4332] ring-2 ring-[#1B4332]/20'
                              : 'border-slate-200 hover:border-slate-400'
                          }`}
                        >
                          <img
                            src={variant.url}
                            alt={variant.label}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-14 object-cover"
                          />
                          <span className="block px-1.5 py-1 text-[10px] font-medium text-slate-700 truncate bg-white">
                            {variant.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
                <div>
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Available Finishes
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {selectedProduct.finishes.join(' · ')}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Recommended Applications
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {selectedProduct.applications.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="md:col-span-7 space-y-6">
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedProduct.description}
                </p>

                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <Ruler className="w-4 h-4 text-[#1B4332]" />
                    <span>Technical Specifications</span>
                  </h3>
                  <div className="border border-slate-200 rounded-lg overflow-hidden divide-y divide-slate-200 text-sm">
                    {selectedProduct.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="px-4 py-2.5 flex items-center justify-between gap-4 odd:bg-slate-50/70"
                      >
                        <span className="text-slate-600">{spec.label}</span>
                        <span className="font-mono font-semibold text-slate-900 text-right tabular-nums text-xs sm:text-sm">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900 mb-2.5 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#1B4332]" />
                    <span>Key Engineering Features</span>
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
                    {selectedProduct.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleEnquireProduct(selectedProduct.id)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#2D6A4F] rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Enquire for This Product</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={`https://wa.me/918368370854?text=${encodeURIComponent(
                      `Hello Bhardwaj Plastiwood, please share rates & availability for ${selectedProduct.name} (${selectedProduct.category} · ${selectedProduct.thickness}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#1B4332]" />
                    <span>Ask Rate on WhatsApp (+91-8368370854)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Brochure Preview & Download Modal */}
      {showBrochureModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="brochure-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
          onClick={() => setShowBrochureModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#B45309]">
                  Bhardwaj Plastiwood · 2026 Edition
                </p>
                <h2
                  id="brochure-modal-title"
                  className="font-display text-xl font-bold text-slate-900"
                >
                  Product Specification Brochure
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadBrochure}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#2D6A4F] rounded-lg transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download HTML Summary</span>
                </button>
                <button
                  type="button"
                  aria-label="Close brochure modal"
                  onClick={() => setShowBrochureModal(false)}
                  className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-display font-bold text-[#1B4332] text-base">
                    Proven Quality WPC, uPVC &amp; PVC Architectural Solutions
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    Behind Ved Mandir, Keshav Nagar, Burari, Delhi 110084
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 mt-0.5 tabular-nums">
                    {PRIMARY_LOCATION.coordinates}
                  </p>
                </div>
                <div className="text-xs font-mono text-slate-800 tabular-nums shrink-0 sm:text-right">
                  <p>+91-9811974609 (Surender)</p>
                  <p>+91-8368370854 (Vikas)</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: 'WPC Division Brochure', src: CATALOG_IMAGES.brochures.wpc },
                  { label: 'PVC Division Brochure', src: CATALOG_IMAGES.brochures.pvc },
                  { label: 'uPVC Division Brochure', src: CATALOG_IMAGES.brochures.upvc },
                ].map((brochure) => (
                  <a
                    key={brochure.label}
                    href={brochure.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group border border-slate-200 rounded-xl overflow-hidden bg-slate-50 hover:border-[#1B4332] transition-colors flex flex-col"
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-slate-100">
                      <ResilientImage
                        src={brochure.src}
                        alt={brochure.label}
                        fallbackTitle={brochure.label}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                      />
                    </div>
                    <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 bg-white border-t border-slate-200">
                      <span className="text-xs font-semibold text-slate-800 truncate">
                        {brochure.label}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#1B4332] shrink-0" />
                    </div>
                  </a>
                ))}
              </div>

              {(['uPVC', 'WPC', 'PVC'] as ProductCategory[]).map((cat) => (
                <div key={cat}>
                  <h3 className="font-display text-base font-bold text-[#1B4332] pb-2 border-b border-slate-200 mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#B45309]" />
                    <span>{cat} Range</span>
                  </h3>
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[540px]">
                      <thead className="bg-slate-50 text-slate-700">
                        <tr>
                          <th className="py-2.5 px-4 font-semibold border-b border-slate-200">Product</th>
                          <th className="py-2.5 px-4 font-semibold border-b border-slate-200">Thickness / Series</th>
                          <th className="py-2.5 px-4 font-semibold border-b border-slate-200">Summary</th>
                          <th className="py-2.5 px-4 font-semibold border-b border-slate-200">Key Features</th>
                          <th className="py-2.5 px-4 font-semibold border-b border-slate-200">Finishes &amp; Applications</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {PRODUCTS.filter((p) => p.category === cat).map((prod) => (
                          <tr key={prod.id}>
                            <td className="py-2.5 px-4 font-semibold text-slate-900">{prod.name}</td>
                            <td className="py-2.5 px-4 font-mono text-[#1B4332] tabular-nums whitespace-nowrap">
                              {prod.thickness}
                            </td>
                            <td className="py-2.5 px-4 text-slate-600">
                              {prod.shortDesc}
                              <span className="block text-[11px] text-slate-500 mt-1">{prod.description}</span>
                            </td>
                            <td className="py-2.5 px-4 text-slate-600">
                              <ul className="list-disc pl-4 space-y-0.5">
                                {prod.features.slice(0, 3).map((f) => (
                                  <li key={f}>{f}</li>
                                ))}
                              </ul>
                            </td>
                            <td className="py-2.5 px-4 text-slate-600">
                              <span className="font-medium text-slate-800">Finishes:</span> {prod.finishes.join(', ')}
                              <span className="block mt-1"><span className="font-medium text-slate-800">Best for:</span> {prod.applications.join(', ')}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}

              <div className="flex items-center gap-2 text-xs text-slate-500 pt-2">
                <Award className="w-4 h-4 text-[#1B4332] shrink-0" />
                <span>
                  Compatible with MES, CPWD, PWD, DDA, Indian Railways &amp; State Housing Board specifications.
                  100% waterproof &amp; termite-proof · Factory-finished, no painting needed · For exact rates, call/WhatsApp
                  +91-8368370854 (Vikas) or +91-9811974609 (Surender) with your sizes.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
