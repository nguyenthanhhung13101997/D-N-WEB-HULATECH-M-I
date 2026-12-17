import type {
  Article,
  CartItem,
  CatalogFilterState,
  OrderFormValues,
  Product,
  PromoVoucher,
  QuoteFormValues,
  VolumeTier,
  VoucherEvaluation,
} from '../types/store';

export function formatVnd(amount: number | null): string {
  if (amount === null || !Number.isFinite(amount)) {
    return 'Liên hệ';
  }
  return `${Math.round(amount).toLocaleString('vi-VN')} đ`;
}

export function calculateDiscountPercent(
  price: number | null,
  originalPrice?: number
): number | null {
  if (price === null || !originalPrice || originalPrice <= price) {
    return null;
  }
  const pct = Math.round(((originalPrice - price) / originalPrice) * 100);
  return pct > 0 ? pct : null;
}

export function calculateSavingsAmount(
  price: number | null,
  originalPrice?: number
): number {
  if (price === null || !originalPrice || originalPrice <= price) {
    return 0;
  }
  return originalPrice - price;
}

export function normalizeVietnameseText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export function filterAndSortProducts(
  products: Product[],
  filters: CatalogFilterState
): Product[] {
  const normalizedQuery = normalizeVietnameseText(filters.query || '');

  const filtered = products.filter((p) => {
    if (filters.categoryId && filters.categoryId !== 'all' && p.categoryId !== filters.categoryId) {
      return false;
    }
    if (filters.subcategoryId && filters.subcategoryId !== 'all' && p.subcategoryId !== filters.subcategoryId) {
      return false;
    }
    if (filters.brand && filters.brand !== 'all' && p.brand.toLowerCase() !== filters.brand.toLowerCase()) {
      return false;
    }
    if (filters.shipping !== 'all' && p.shipping !== filters.shipping) {
      return false;
    }
    if (filters.promoOnly) {
      const disc = calculateDiscountPercent(p.price, p.originalPrice);
      if (!disc) return false;
    }
    if (filters.priceRange !== 'all') {
      if (filters.priceRange === 'contact') {
        if (p.price !== null) return false;
      } else {
        if (p.price === null) return false;
        if (filters.priceRange === 'under-1m' && p.price >= 1_000_000) return false;
        if (filters.priceRange === '1m-5m' && (p.price < 1_000_000 || p.price > 5_000_000)) return false;
        if (filters.priceRange === '5m-15m' && (p.price <= 5_000_000 || p.price > 15_000_000)) return false;
        if (filters.priceRange === 'over-15m' && p.price <= 15_000_000) return false;
      }
    }
    if (normalizedQuery) {
      const haystack = normalizeVietnameseText(
        `${p.name} ${p.sku} ${p.brand} ${p.shortSummary} ${p.categoryId} ${p.subcategoryId}`
      );
      const terms = normalizedQuery.split(/\s+/).filter(Boolean);
      if (!terms.every((t) => haystack.includes(t))) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  switch (filters.sort) {
    case 'bestselling':
      sorted.sort((a, b) => b.soldCount - a.soldCount);
      break;
    case 'price-asc':
      sorted.sort((a, b) => {
        if (a.price === null && b.price === null) return 0;
        if (a.price === null) return 1;
        if (b.price === null) return -1;
        return a.price - b.price;
      });
      break;
    case 'price-desc':
      sorted.sort((a, b) => {
        if (a.price === null && b.price === null) return 0;
        if (a.price === null) return 1;
        if (b.price === null) return -1;
        return b.price - a.price;
      });
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case 'popular':
    default:
      sorted.sort((a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)) || b.soldCount - a.soldCount);
      break;
  }

  return sorted;
}

export function searchArticles(articles: Article[], query: string): Article[] {
  const norm = normalizeVietnameseText(query || '');
  if (!norm) return articles;
  const terms = norm.split(/\s+/).filter(Boolean);
  return articles.filter((a) => {
    const haystack = normalizeVietnameseText(`${a.title} ${a.excerpt} ${a.category} ${a.author}`);
    return terms.every((t) => haystack.includes(t));
  });
}

export interface PaginationResult<T> {
  items: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
  startIndex: number;
  endIndex: number;
  hasPrev: boolean;
  hasNext: boolean;
}

export function paginateItems<T>(
  items: T[],
  requestedPage: number,
  pageSize: number
): PaginationResult<T> {
  const safePageSize = Math.max(1, Math.floor(pageSize));
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize));
  const currentPage = Math.min(Math.max(1, Math.floor(requestedPage) || 1), totalPages);

  if (totalItems === 0) {
    return {
      items: [],
      currentPage: 1,
      totalPages: 1,
      totalItems: 0,
      startIndex: 0,
      endIndex: 0,
      hasPrev: false,
      hasNext: false,
    };
  }

  const zeroStart = (currentPage - 1) * safePageSize;
  const pageItems = items.slice(zeroStart, zeroStart + safePageSize);

  return {
    items: pageItems,
    currentPage,
    totalPages,
    totalItems,
    startIndex: zeroStart + 1,
    endIndex: zeroStart + pageItems.length,
    hasPrev: currentPage > 1,
    hasNext: currentPage < totalPages,
  };
}

// === CRO VOLUME TIER & VOUCHER ENGINE ===

export const VOLUME_TIERS: VolumeTier[] = [
  { minQty: 1, maxQty: 2, discountPercent: 0, label: '1–2 SP', perk: 'Giá niêm yết ưu đãi' },
  { minQty: 3, maxQty: 4, discountPercent: 3, label: '3–4 SP', perk: 'Giảm thêm 3%' },
  { minQty: 5, maxQty: 9, discountPercent: 5, label: '5–9 SP', perk: 'Giảm thêm 5%' },
  { minQty: 10, maxQty: null, discountPercent: 8, label: '10+ SP', perk: 'Giảm 8% + FreeShip' },
];

export const PROMO_VOUCHERS: PromoVoucher[] = [
  {
    code: 'HULATECH5',
    title: 'Giảm 5% đơn thiết bị mạng',
    description: 'Đơn từ 2.000.000 đ · Tối đa 1.000.000 đ',
    percentOff: 5,
    minSubtotal: 2_000_000,
    maxDiscount: 1_000_000,
  },
  {
    code: 'DUAN10',
    title: 'Ưu đãi công trình & doanh nghiệp 10%',
    description: 'Đơn từ 15.000.000 đ · Tối đa 3.000.000 đ',
    percentOff: 10,
    minSubtotal: 15_000_000,
    maxDiscount: 3_000_000,
  },
];

export function getVolumeTierDiscount(totalQuantity: number): {
  currentTier: VolumeTier;
  nextTier: VolumeTier | null;
  unitsToNextTier: number;
} {
  let currentTier = VOLUME_TIERS[0];
  for (const tier of VOLUME_TIERS) {
    if (totalQuantity >= tier.minQty) {
      currentTier = tier;
    }
  }
  const idx = VOLUME_TIERS.indexOf(currentTier);
  const nextTier = idx < VOLUME_TIERS.length - 1 ? VOLUME_TIERS[idx + 1] : null;
  const unitsToNextTier = nextTier ? Math.max(0, nextTier.minQty - totalQuantity) : 0;
  return { currentTier, nextTier, unitsToNextTier };
}

export function evaluateVoucherCode(rawCode: string, eligibleSubtotal: number): VoucherEvaluation {
  const normalized = rawCode.trim().toUpperCase();
  if (!normalized) {
    return { valid: false, code: '', discountAmount: 0, message: '' };
  }
  const voucher = PROMO_VOUCHERS.find((v) => v.code === normalized);
  if (!voucher) {
    return {
      valid: false,
      code: normalized,
      discountAmount: 0,
      message: 'Mã ưu đãi không tồn tại. Hãy thử HULATECH5 hoặc DUAN10.',
    };
  }
  if (eligibleSubtotal < voucher.minSubtotal) {
    const missing = voucher.minSubtotal - eligibleSubtotal;
    return {
      valid: false,
      code: voucher.code,
      discountAmount: 0,
      message: `Cần thêm ${formatVnd(missing)} để áp dụng mã ${voucher.code}.`,
    };
  }
  const computed = Math.min(
    voucher.maxDiscount,
    Math.round((eligibleSubtotal * voucher.percentOff) / 100)
  );
  return {
    valid: true,
    code: voucher.code,
    discountAmount: computed,
    message: `Đã áp dụng ${voucher.code} — Tiết kiệm ${formatVnd(computed)}`,
  };
}

export interface BundlePricingSummary {
  itemCount: number;
  retailTotal: number;
  bundleDiscountAmount: number;
  finalTotal: number;
  hasContactItems: boolean;
}

export function calculateBundlePricing(
  selectedItems: Array<{ productId: string; quantity: number }>,
  productMap: Map<string, Product>,
  bundleDiscountPct: number
): BundlePricingSummary {
  let itemCount = 0;
  let retailTotal = 0;
  let hasContactItems = false;

  for (const item of selectedItems) {
    const prod = productMap.get(item.productId);
    if (!prod || item.quantity <= 0) continue;
    itemCount += item.quantity;
    if (prod.price === null) {
      hasContactItems = true;
    } else {
      retailTotal += prod.price * item.quantity;
    }
  }

  const bundleDiscountAmount =
    itemCount >= 2 ? Math.round((retailTotal * bundleDiscountPct) / 100) : 0;
  const finalTotal = Math.max(0, retailTotal - bundleDiscountAmount);

  return {
    itemCount,
    retailTotal,
    bundleDiscountAmount,
    finalTotal,
    hasContactItems,
  };
}

export interface CartTotals {
  totalQuantity: number;
  subtotal: number;
  volumeDiscountPercent: number;
  volumeDiscountAmount: number;
  voucherCode: string;
  voucherDiscountAmount: number;
  netSubtotal: number;
  vatAmount: number;
  shippingFee: number;
  total: number;
  totalSavings: number;
  hasContactItems: boolean;
  freeShippingEligible: boolean;
  amountToFreeShipping: number;
  nextVolumeTier: VolumeTier | null;
  unitsToNextTier: number;
}

export const FREE_SHIPPING_THRESHOLD = 5_000_000;

export function calculateCartTotals(
  items: CartItem[],
  productMap: Map<string, Product>,
  includeVat: boolean,
  shippingMode: 'express' | 'standard',
  voucherCode = ''
): CartTotals {
  let totalQuantity = 0;
  let subtotal = 0;
  let catalogSavings = 0;
  let hasContactItems = false;

  for (const item of items) {
    const prod = productMap.get(item.productId);
    if (!prod || item.quantity <= 0) continue;
    totalQuantity += item.quantity;
    if (prod.price === null) {
      hasContactItems = true;
    } else {
      subtotal += prod.price * item.quantity;
      if (prod.originalPrice && prod.originalPrice > prod.price) {
        catalogSavings += (prod.originalPrice - prod.price) * item.quantity;
      }
    }
  }

  const { currentTier, nextTier, unitsToNextTier } = getVolumeTierDiscount(totalQuantity);
  const volumeDiscountPercent = currentTier.discountPercent;
  const volumeDiscountAmount = Math.round((subtotal * volumeDiscountPercent) / 100);
  const afterVolume = Math.max(0, subtotal - volumeDiscountAmount);

  const voucherEval = evaluateVoucherCode(voucherCode, afterVolume);
  const voucherDiscountAmount = voucherEval.valid ? voucherEval.discountAmount : 0;
  const appliedCode = voucherEval.valid ? voucherEval.code : '';

  const netSubtotal = Math.max(0, afterVolume - voucherDiscountAmount);
  const freeShippingEligible = netSubtotal >= FREE_SHIPPING_THRESHOLD || totalQuantity >= 10;
  const amountToFreeShipping = freeShippingEligible
    ? 0
    : Math.max(0, FREE_SHIPPING_THRESHOLD - netSubtotal);

  const shippingFee =
    totalQuantity === 0
      ? 0
      : freeShippingEligible
      ? 0
      : shippingMode === 'express'
      ? 60_000
      : 35_000;

  const vatAmount = includeVat ? Math.round(netSubtotal * 0.1) : 0;
  const total = netSubtotal + vatAmount + shippingFee;
  const totalSavings = catalogSavings + volumeDiscountAmount + voucherDiscountAmount;

  return {
    totalQuantity,
    subtotal,
    volumeDiscountPercent,
    volumeDiscountAmount,
    voucherCode: appliedCode,
    voucherDiscountAmount,
    netSubtotal,
    vatAmount,
    shippingFee,
    total,
    totalSavings,
    hasContactItems,
    freeShippingEligible,
    amountToFreeShipping,
    nextVolumeTier: nextTier,
    unitsToNextTier,
  };
}

export function toggleCompareList(
  currentIds: string[],
  productId: string,
  maxItems = 4
): { ids: string[]; status: 'added' | 'removed' | 'full' } {
  if (currentIds.includes(productId)) {
    return { ids: currentIds.filter((id) => id !== productId), status: 'removed' };
  }
  if (currentIds.length >= maxItems) {
    return { ids: currentIds, status: 'full' };
  }
  return { ids: [...currentIds, productId], status: 'added' };
}

export function validateVietnamesePhone(phone: string): boolean {
  const digits = phone.replace(/[\s.-]/g, '');
  return /^(0|\+84)[35789]\d{8}$/.test(digits);
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validateOrderForm(form: OrderFormValues): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!form.fullName.trim() || form.fullName.trim().length < 2) {
    errors.fullName = 'Vui lòng nhập họ và tên người nhận.';
  }
  if (!validateVietnamesePhone(form.phone)) {
    errors.phone = 'Số điện thoại không hợp lệ (VD: 0973 464 486).';
  }
  if (form.email.trim() && !validateEmail(form.email)) {
    errors.email = 'Địa chỉ email không đúng định dạng.';
  }
  if (!form.address.trim() || form.address.trim().length < 6) {
    errors.address = 'Vui lòng nhập địa chỉ giao hàng chi tiết.';
  }
  if (!form.city.trim()) {
    errors.city = 'Vui lòng chọn Tỉnh / Thành phố.';
  }
  if (form.includeVat) {
    if (!form.companyName.trim()) {
      errors.companyName = 'Vui lòng nhập tên công ty để xuất hóa đơn VAT.';
    }
    if (!form.taxCode.trim() || form.taxCode.trim().length < 10) {
      errors.taxCode = 'Mã số thuế doanh nghiệp phải có ít nhất 10 ký tự.';
    }
  }
  return errors;
}

export function validateQuoteForm(form: QuoteFormValues): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!form.fullName.trim()) {
    errors.fullName = 'Vui lòng nhập họ tên người liên hệ.';
  }
  if (!validateVietnamesePhone(form.phone)) {
    errors.phone = 'Vui lòng nhập số điện thoại hợp lệ.';
  }
  if (!validateEmail(form.email)) {
    errors.email = 'Vui lòng nhập email để nhận file báo giá.';
  }
  if (!form.productSummary.trim()) {
    errors.productSummary = 'Vui lòng ghi rõ tên hoặc mã sản phẩm cần báo giá.';
  }
  return errors;
}

export function validateQuickLeadForm(input: {
  name: string;
  phone: string;
  need: string;
}): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Vui lòng nhập tên hoặc tên công ty.';
  }
  if (!validateVietnamesePhone(input.phone)) {
    errors.phone = 'Nhập số điện thoại / Zalo hợp lệ (10 số).';
  }
  if (!input.need.trim() || input.need.trim().length < 5) {
    errors.need = 'Vui lòng mô tả ngắn thiết bị hoặc dự án cần báo giá.';
  }
  return errors;
}

export function validateReviewInput(input: {
  author: string;
  email: string;
  comment: string;
  rating: number;
}): Record<string, string> {
  const errors: Record<string, string> = {};
  if (input.rating < 1 || input.rating > 5) {
    errors.rating = 'Vui lòng chọn số sao đánh giá.';
  }
  if (!input.author.trim() || input.author.trim().length < 2) {
    errors.author = 'Vui lòng nhập họ và tên.';
  }
  if (!validateEmail(input.email)) {
    errors.email = 'Vui lòng nhập email hợp lệ.';
  }
  if (!input.comment.trim() || input.comment.trim().length < 8) {
    errors.comment = 'Nội dung đánh giá cần ít nhất 8 ký tự.';
  }
  return errors;
}
