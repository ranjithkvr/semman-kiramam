export type ProductType = 'bottle' | 'jar' | 'tin';
export type ProductCategory = 'oil' | 'cashew' | 'bulk';

export interface PackVariant {
  id: string;
  name: string;
  price: number;
  mrp: number;
  unitRate: string;
  imageKey?: string;
}

export interface Product {
  id: string;
  name: string;
  upper: string;
  sizes: string;
  type: ProductType;
  category: ProductCategory;
  fill: string;
  labelBg: string;
  accent: string;
  orderable: boolean;
  variants: PackVariant[];
  description: string;
  uses: string;
  shelfLife: string;
}

export interface CartItem {
  /** productId + variantId, used to merge equal lines */
  key: string;
  productId: string;
  productName: string;
  variant: PackVariant;
  quantity: number;
}
