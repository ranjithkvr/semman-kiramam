import type { PackVariant, Product } from '../types';

export const GROUNDNUT_VARIANTS: PackVariant[] = [
  {
    id: '1l-plastic',
    name: '1L plastic bottle',
    price: 350,
    unitRate: '₹350/L',
    mrp: 425,
    imageKey: 'groundnut1l',
  },
  {
    id: '1l-glass',
    name: '1L glass bottle',
    price: 411,
    unitRate: '₹411/L',
    mrp: 525,
    imageKey: 'groundnutPoster',
  },
  {
    id: '2l-can',
    name: '2L can',
    price: 701,
    unitRate: '₹350/L',
    mrp: 850,
    imageKey: 'groundnutTin',
  },
  {
    id: '5l-can',
    name: '5L can',
    price: 1649,
    unitRate: '₹330/L',
    mrp: 2000,
    imageKey: 'groundnutTin',
  },
  {
    id: '5l-tin',
    name: '5L tin can',
    price: 1814,
    unitRate: '₹363/L',
    mrp: 2200,
    imageKey: 'groundnutTin',
  },
  {
    id: '15l-tin',
    name: '15L tin can',
    price: 4465,
    unitRate: '₹298/L',
    mrp: 5700,
    imageKey: 'groundnutTin',
  },
];

const cashewVariant = (
  id: string,
  pack: string,
  price: number,
  mrp: number
): PackVariant[] => [{ id, name: pack, price, mrp, unitRate: pack }];

export const PRODUCTS: Product[] = [
  {
    id: 'groundnut-oil',
    name: 'Groundnut Oil',
    upper: 'GROUNDNUT OIL',
    sizes: '250ML · 500ML · 1L · 5L',
    type: 'bottle',
    category: 'oil',
    fill: '#E8A825',
    labelBg: '#F6E8CC',
    accent: '#C84B1D',
    orderable: true,
    variants: GROUNDNUT_VARIANTS,
    description:
      'Semman Kiramam cold-pressed groundnut oil is made in small batches using a traditional wood-press process.',
    uses: 'A versatile choice for everyday cooking and family meals.',
    shelfLife: '9 months in cool, dark storage.',
    imageKey: 'groundnut1l',
  },
  {
    id: 'coconut-oil',
    name: 'Coconut Oil',
    upper: 'VIRGIN COCONUT OIL',
    sizes: '250ML · 500ML · 1L · 5L',
    type: 'bottle',
    category: 'oil',
    fill: '#F3EFE4',
    labelBg: '#EFE4D4',
    accent: '#3B6E22',
    orderable: false,
    variants: [],
    description:
      'Virgin coconut oil pressed from fresh coconut, with no bleaching or deodorising.',
    uses: 'Cooking, hair care, and skincare.',
    shelfLife: '9 months in cool, dark storage.',
    imageKey: 'showcaseLineup',
  },
  {
    id: 'cashew-jumbo-halves-250g',
    name: 'Cashew Jumbo Halves (250G)',
    upper: 'CASHEW JUMBO HALVES',
    sizes: '250G',
    type: 'jar',
    category: 'cashew',
    fill: '#EAD7B0',
    labelBg: '#FAF6F1',
    accent: '#C84B1D',
    orderable: true,
    variants: cashewVariant('jumbo-250g', '250G', 275, 335),
    description:
      'Cashew Jumbo Halves (250G), hand-sorted and packed for freshness.',
    uses: 'Snacking, sweets, and rich gravies.',
    shelfLife: '6 months when sealed and stored in a cool, dry place.',
    imageKey: 'cashewJumboHalves',
  },
  {
    id: 'cashew-w180-500g',
    name: 'Cashew W180 (500 Gm)',
    upper: 'CASHEW W180',
    sizes: '500G',
    type: 'jar',
    category: 'cashew',
    fill: '#DFBE86',
    labelBg: '#FAF6F1',
    accent: '#4C5520',
    orderable: true,
    variants: cashewVariant('w180-500g', '500G', 810, 970),
    description: 'Cashew W180 (500 Gm), the premium large grade, packed fresh.',
    uses: 'Gifting, roasting, and premium sweets.',
    shelfLife: '6 months when sealed and stored in a cool, dry place.',
    imageKey: 'cashewW180',
  },
  {
    id: 'cashew-w240-250g',
    name: 'Cashews W240 (250 Gms)',
    upper: 'CASHEWS W240',
    sizes: '250G',
    type: 'jar',
    category: 'cashew',
    fill: '#C69F68',
    labelBg: '#FAF6F1',
    accent: '#3A220E',
    orderable: true,
    variants: cashewVariant('w240-250g', '250G', 640, 770),
    description: 'Cashews W240 (250 Gms), a versatile everyday cashew grade.',
    uses: 'Curries, biryanis, and snacks.',
    shelfLife: '6 months when sealed and stored in a cool, dry place.',
    imageKey: 'cashewW240',
  },
  {
    id: 'cashew-w320-500g',
    name: 'Cashews W320 (500 Gms)',
    upper: 'CASHEWS W320',
    sizes: '500G',
    type: 'jar',
    category: 'cashew',
    fill: '#EAD7B0',
    labelBg: '#FAF6F1',
    accent: '#C84B1D',
    orderable: true,
    variants: cashewVariant('w320-500g', '500G', 570, 690),
    description: 'Cashews W320 (500 Gms), a dependable grade for everyday cooking.',
    uses: 'Everyday cooking, gravies, and snacks.',
    shelfLife: '6 months when sealed and stored in a cool, dry place.',
    imageKey: 'cashewW320',
  },
  {
    id: 'cashew-natural-wholes-500g',
    name: 'Cashews Natural Wholes (500 Gms)',
    upper: 'CASHEWS NATURAL WHOLES',
    sizes: '500G',
    type: 'jar',
    category: 'cashew',
    fill: '#DFBE86',
    labelBg: '#FAF6F1',
    accent: '#4C5520',
    orderable: true,
    variants: cashewVariant('natural-wholes-500g', '500G', 550, 670),
    description:
      'Cashews Natural Wholes (500 Gms), unpolished whole kernels packed fresh.',
    uses: 'Cooking, roasting, and cashew milk.',
    shelfLife: '6 months when sealed and stored in a cool, dry place.',
    imageKey: 'cashewNaturalWholes',
  },
];

export const DEFAULT_PRODUCT_ID = 'groundnut-oil';

export function findProduct(idOrName?: string): Product | undefined {
  if (!idOrName) return undefined;
  const needle = idOrName.trim().toLowerCase();
  return PRODUCTS.find(
    (product) =>
      product.id.toLowerCase() === needle || product.name.toLowerCase() === needle
  );
}
