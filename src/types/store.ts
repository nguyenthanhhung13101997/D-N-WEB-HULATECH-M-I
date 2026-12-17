export type ShippingType = 'express' | 'standard';

export type SearchScope = 'products' | 'articles';

export type SortOption = 'popular' | 'bestselling' | 'price-asc' | 'price-desc' | 'rating';

export type AppView =
  | { type: 'home' }
  | {
      type: 'catalog';
      categoryId?: string;
      subcategoryId?: string;
      brand?: string;
      query?: string;
      promoOnly?: boolean;
      title?: string;
    }
  | { type: 'product'; productId: string }
  | { type: 'checkout' }
  | { type: 'about' }
  | { type: 'news'; articleId?: string; query?: string }
  | { type: 'videos'; videoId?: string }
  | { type: 'payment' }
  | { type: 'contact' };

export interface SubCategory {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
  shortName: string;
  iconKey: string;
  subcategories: SubCategory[];
  featuredBrands: string[];
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductDatasheet {
  title: string;
  size: string;
  format: string;
  summary: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ProductReview {
  id: string;
  author: string;
  email?: string;
  rating: number;
  comment: string;
  date: string;
  verifiedPurchase?: boolean;
  reply?: {
    author: string;
    text: string;
  };
}

export type ProductVisualVariant =
  | 'photo-cat6'
  | 'photo-rack'
  | 'photo-fiber'
  | 'photo-switch'
  | 'photo-hero-rack'
  | 'photo-hero-net'
  | 'svg-control-cable'
  | 'svg-coax-cable'
  | 'svg-fiber-cable'
  | 'svg-patch-cord'
  | 'svg-odf-outdoor'
  | 'svg-wifi-ap'
  | 'svg-nas-server'
  | 'svg-hdpe-pipe'
  | 'svg-ups'
  | 'svg-camera'
  | 'svg-sfp-module'
  | 'svg-converter';

export interface Product {
  id: string;
  name: string;
  sku: string;
  categoryId: string;
  subcategoryId: string;
  brand: string;
  origin: string;
  price: number | null; // null renders as "Liên hệ"
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  soldCount: number;
  inStock: boolean;
  shipping: ShippingType;
  shippingLabel: string;
  visual: ProductVisualVariant;
  gallery: ProductVisualVariant[];
  isBestSeller?: boolean;
  homeSection?: 'rack' | 'cable' | 'network' | 'optical';
  shortSummary: string;
  highlights: ProductSpec[];
  fullSpecs: ProductSpec[];
  descriptionParagraphs: string[];
  datasheets: ProductDatasheet[];
  faqs: ProductFaq[];
  relatedIds: string[];
  accessoryIds: string[];
  initialReviews: ProductReview[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface OrderFormValues {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  note: string;
  shippingMode: 'express' | 'standard';
  paymentMethod: 'bank' | 'cod' | 'b2b';
  includeVat: boolean;
  companyName: string;
  taxCode: string;
}

export interface OrderRecord {
  orderCode: string;
  createdAt: string;
  items: Array<{
    productId: string;
    name: string;
    sku: string;
    price: number | null;
    quantity: number;
  }>;
  customer: OrderFormValues;
  subtotal: number;
  volumeDiscountAmount?: number;
  voucherCode?: string;
  voucherDiscountAmount?: number;
  vatAmount: number;
  shippingFee: number;
  total: number;
  hasContactItems: boolean;
}

export interface VolumeTier {
  minQty: number;
  maxQty: number | null;
  discountPercent: number;
  label: string;
  perk?: string;
}

export interface PromoVoucher {
  code: string;
  title: string;
  description: string;
  percentOff: number;
  minSubtotal: number;
  maxDiscount: number;
}

export interface VoucherEvaluation {
  valid: boolean;
  code: string;
  discountAmount: number;
  message: string;
}

export interface ProjectBundleItem {
  productId: string;
  defaultQty: number;
  roleNote: string;
}

export interface ProjectBundle {
  id: string;
  name: string;
  audience: string;
  summary: string;
  bundleDiscountPct: number;
  deliveryNote: string;
  items: ProjectBundleItem[];
}

export interface CustomerTestimonial {
  id: string;
  quote: string;
  authorName: string;
  role: string;
  company: string;
  projectScale: string;
  outcomeMetric: string;
}

export interface QuoteFormValues {
  fullName: string;
  company: string;
  phone: string;
  email: string;
  productSummary: string;
  quantityNote: string;
  needCoCq: boolean;
  notes: string;
}

export interface QuoteRecord extends QuoteFormValues {
  id: string;
  createdAt: string;
}

export interface Article {
  id: string;
  title: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
  excerpt: string;
  coverVariant: ProductVisualVariant;
  sections: Array<{ heading: string; body: string }>;
}

export interface VideoItem {
  id: string;
  title: string;
  platform: 'TikTok' | 'YouTube';
  duration: string;
  date: string;
  views: string;
  productId: string;
  coverVariant: ProductVisualVariant;
  summary: string;
  highlights: string[];
}

export interface Consultant {
  id: string;
  name: string;
  role: string;
  phone: string;
  zalo: string;
}

export interface CatalogFilterState {
  categoryId: string;
  subcategoryId: string;
  brand: string;
  query: string;
  priceRange: 'all' | 'under-1m' | '1m-5m' | '5m-15m' | 'over-15m' | 'contact';
  shipping: 'all' | ShippingType;
  promoOnly: boolean;
  sort: SortOption;
}
