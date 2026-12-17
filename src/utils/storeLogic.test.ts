import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBundlePricing,
  calculateCartTotals,
  calculateDiscountPercent,
  evaluateVoucherCode,
  filterAndSortProducts,
  formatVnd,
  getVolumeTierDiscount,
  normalizeVietnameseText,
  paginateItems,
  toggleCompareList,
  validateOrderForm,
  validateQuickLeadForm,
  validateQuoteForm,
  validateReviewInput,
} from './storeLogic';
import type { OrderFormValues, Product } from '../types/store';

const mockProducts: Product[] = [
  {
    id: 'p1',
    name: 'Dây cáp mạng Cat6 UTP CommScope 1427254-6',
    sku: '1427254-6',
    categoryId: 'cap-cac-loai',
    subcategoryId: 'cap-mang-cat6',
    brand: 'CommScope',
    origin: 'China',
    price: 4285000,
    originalPrice: 4650000,
    rating: 5.0,
    reviewCount: 9,
    soldCount: 20980,
    inStock: true,
    shipping: 'express',
    shippingLabel: 'Hỏa tốc',
    visual: 'photo-cat6',
    gallery: ['photo-cat6'],
    isBestSeller: true,
    shortSummary: 'Cáp mạng lõi đồng 23AWG',
    highlights: [],
    fullSpecs: [],
    descriptionParagraphs: [],
    datasheets: [],
    faqs: [],
    relatedIds: [],
    accessoryIds: [],
    initialReviews: [],
  },
  {
    id: 'p2',
    name: 'Tủ Rack 6U D400 Maxtel MTR-6U400',
    sku: 'MTR-6U400',
    categoryId: 'tu-rack',
    subcategoryId: 'tu-rack-treo-tuong',
    brand: 'Maxtel',
    origin: 'Việt Nam',
    price: null,
    rating: 4.9,
    reviewCount: 5,
    soldCount: 2761,
    inStock: true,
    shipping: 'express',
    shippingLabel: 'Hỏa tốc',
    visual: 'photo-rack',
    gallery: ['photo-rack'],
    isBestSeller: true,
    shortSummary: 'Tủ rack treo tường thép sơn tĩnh điện',
    highlights: [],
    fullSpecs: [],
    descriptionParagraphs: [],
    datasheets: [],
    faqs: [],
    relatedIds: [],
    accessoryIds: [],
    initialReviews: [],
  },
  {
    id: 'p3',
    name: 'Hộp phối quang ODF 24FO lắp rack',
    sku: 'ODF-24FO-R',
    categoryId: 'phu-kien-quang',
    subcategoryId: 'hop-phoi-quang-odf',
    brand: 'Maxtel',
    origin: 'Việt Nam',
    price: 850000,
    originalPrice: 980000,
    rating: 4.8,
    reviewCount: 12,
    soldCount: 3218,
    inStock: true,
    shipping: 'standard',
    shippingLabel: '1-3 Ngày',
    visual: 'photo-fiber',
    gallery: ['photo-fiber'],
    shortSummary: 'Hộp phối quang 24 cổng đầy đủ phụ kiện',
    highlights: [],
    fullSpecs: [],
    descriptionParagraphs: [],
    datasheets: [],
    faqs: [],
    relatedIds: [],
    accessoryIds: [],
    initialReviews: [],
  },
];

test('formatVnd formats currency and handles null as Liên hệ', () => {
  assert.equal(formatVnd(null), 'Liên hệ');
  assert.match(formatVnd(4285000), /4[.,]285[.,]000 đ/);
});

test('calculateDiscountPercent computes rounded discount only when original > price', () => {
  assert.equal(calculateDiscountPercent(850000, 980000), 13);
  assert.equal(calculateDiscountPercent(null, 980000), null);
  assert.equal(calculateDiscountPercent(1000000, 900000), null);
});

test('normalizeVietnameseText strips diacritics cleanly', () => {
  assert.equal(normalizeVietnameseText('Dây Cáp Mạng Điện Thoại'), 'day cap mang dien thoai');
});

test('filterAndSortProducts filters by accent-insensitive search, category, promo, and sorts by price', () => {
  const byQuery = filterAndSortProducts(mockProducts, {
    categoryId: 'all',
    subcategoryId: 'all',
    brand: 'all',
    query: 'cap mang commscope',
    priceRange: 'all',
    shipping: 'all',
    promoOnly: false,
    sort: 'popular',
  });
  assert.equal(byQuery.length, 1);
  assert.equal(byQuery[0].id, 'p1');

  const sortedAsc = filterAndSortProducts(mockProducts, {
    categoryId: 'all',
    subcategoryId: 'all',
    brand: 'all',
    query: '',
    priceRange: 'all',
    shipping: 'all',
    promoOnly: false,
    sort: 'price-asc',
  });
  assert.deepEqual(
    sortedAsc.map((p) => p.id),
    ['p3', 'p1', 'p2']
  );

  const contactOnly = filterAndSortProducts(mockProducts, {
    categoryId: 'all',
    subcategoryId: 'all',
    brand: 'all',
    query: '',
    priceRange: 'contact',
    shipping: 'all',
    promoOnly: false,
    sort: 'popular',
  });
  assert.deepEqual(
    contactOnly.map((p) => p.id),
    ['p2']
  );
});

test('getVolumeTierDiscount returns accurate B2B bulk tiers and next-tier gap', () => {
  const t1 = getVolumeTierDiscount(2);
  assert.equal(t1.currentTier.discountPercent, 0);
  assert.equal(t1.unitsToNextTier, 1);

  const t3 = getVolumeTierDiscount(3);
  assert.equal(t3.currentTier.discountPercent, 3);
  assert.equal(t3.unitsToNextTier, 2);

  const t5 = getVolumeTierDiscount(5);
  assert.equal(t5.currentTier.discountPercent, 5);

  const t12 = getVolumeTierDiscount(12);
  assert.equal(t12.currentTier.discountPercent, 8);
  assert.equal(t12.nextTier, null);
});

test('evaluateVoucherCode validates promo rules, minimum spend, and discount caps', () => {
  const invalid = evaluateVoucherCode('KHONGCO', 5_000_000);
  assert.equal(invalid.valid, false);
  assert.equal(invalid.discountAmount, 0);

  const tooLow = evaluateVoucherCode('DUAN10', 8_000_000);
  assert.equal(tooLow.valid, false);

  const hulatech5 = evaluateVoucherCode('hulatech5', 10_000_000);
  assert.equal(hulatech5.valid, true);
  assert.equal(hulatech5.discountAmount, 500_000);

  const capped = evaluateVoucherCode('HULATECH5', 50_000_000);
  assert.equal(capped.valid, true);
  assert.equal(capped.discountAmount, 1_000_000);
});

test('calculateBundlePricing computes combo savings cleanly', () => {
  const map = new Map(mockProducts.map((p) => [p.id, p]));
  const res = calculateBundlePricing(
    [
      { productId: 'p1', quantity: 1 },
      { productId: 'p3', quantity: 2 },
    ],
    map,
    8
  );
  assert.equal(res.itemCount, 3);
  assert.equal(res.retailTotal, 5_985_000);
  assert.equal(res.bundleDiscountAmount, Math.round(5_985_000 * 0.08));
  assert.equal(res.finalTotal, 5_985_000 - res.bundleDiscountAmount);
});

test('calculateCartTotals integrates volume discounts, vouchers, VAT, and free shipping threshold', () => {
  const map = new Map(mockProducts.map((p) => [p.id, p]));
  const smallOrder = calculateCartTotals([{ productId: 'p3', quantity: 2 }], map, false, 'standard');
  assert.equal(smallOrder.subtotal, 1_700_000);
  assert.equal(smallOrder.volumeDiscountAmount, 0);
  assert.equal(smallOrder.shippingFee, 35_000);
  assert.equal(smallOrder.total, 1_735_000);

  const bulkVatVoucher = calculateCartTotals(
    [
      { productId: 'p1', quantity: 2 },
      { productId: 'p2', quantity: 1 },
    ],
    map,
    true,
    'express',
    'HULATECH5'
  );
  // 3 items -> 3% volume discount on 8,570,000 = 257,100 -> afterVolume = 8,312,900
  // HULATECH5 (5%) = 415,645 -> netSubtotal = 7,897,255
  // VAT (10%) = 789,726 -> total = 8,686,981, free shipping (net >= 5M)
  assert.equal(bulkVatVoucher.totalQuantity, 3);
  assert.equal(bulkVatVoucher.volumeDiscountPercent, 3);
  assert.equal(bulkVatVoucher.volumeDiscountAmount, 257_100);
  assert.equal(bulkVatVoucher.voucherDiscountAmount, 415_645);
  assert.equal(bulkVatVoucher.netSubtotal, 7_897_255);
  assert.equal(bulkVatVoucher.shippingFee, 0);
  assert.equal(bulkVatVoucher.vatAmount, 789_726);
  assert.equal(bulkVatVoucher.total, 8_686_981);
  assert.equal(bulkVatVoucher.hasContactItems, true);
});

test('toggleCompareList enforces max 4 products and toggles removal', () => {
  const state = toggleCompareList(['p1', 'p2', 'p3'], 'p4', 4);
  assert.equal(state.status, 'added');
  assert.equal(state.ids.length, 4);

  const full = toggleCompareList(state.ids, 'p5', 4);
  assert.equal(full.status, 'full');

  const removed = toggleCompareList(state.ids, 'p2', 4);
  assert.equal(removed.status, 'removed');
  assert.deepEqual(removed.ids, ['p1', 'p3', 'p4']);
});

test('form validators reject invalid inputs and accept valid inputs', () => {
  const emptyOrder: OrderFormValues = {
    fullName: '',
    phone: '123',
    email: 'bad-email',
    address: 'a',
    city: '',
    note: '',
    shippingMode: 'express',
    paymentMethod: 'bank',
    includeVat: true,
    companyName: '',
    taxCode: '123',
  };
  const orderErrors = validateOrderForm(emptyOrder);
  assert.ok(orderErrors.fullName);
  assert.ok(orderErrors.phone);
  assert.ok(orderErrors.companyName);
  assert.ok(orderErrors.taxCode);

  assert.ok(validateQuickLeadForm({ name: '', phone: '123', need: 'a' }).phone);
  assert.deepEqual(
    validateQuickLeadForm({
      name: 'Công ty An Phát',
      phone: '0973464486',
      need: 'Báo giá 5 thùng Cat6 CommScope + 1 tủ rack 20U',
    }),
    {}
  );

  assert.ok(
    validateQuoteForm({
      fullName: '',
      company: '',
      phone: '000',
      email: 'bad',
      productSummary: '',
      quantityNote: '',
      needCoCq: true,
      notes: '',
    }).phone
  );

  assert.deepEqual(
    validateReviewInput({
      author: 'Trần Văn Nam',
      email: 'nam@fpt.vn',
      comment: 'Giao hàng rất nhanh, đầy đủ chứng từ CO CQ.',
      rating: 5,
    }),
    {}
  );
});

test('paginateItems splits 28 items into 10-per-page mobile chunks (2 cols x 5 rows) and clamps bounds', () => {
  const sample = Array.from({ length: 28 }, (_, i) => i + 1);

  const p1 = paginateItems(sample, 1, 10);
  assert.equal(p1.items.length, 10);
  assert.equal(p1.startIndex, 1);
  assert.equal(p1.endIndex, 10);
  assert.equal(p1.totalPages, 3);
  assert.equal(p1.hasPrev, false);
  assert.equal(p1.hasNext, true);

  const p2 = paginateItems(sample, 2, 10);
  assert.deepEqual(p2.items, [11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
  assert.equal(p2.startIndex, 11);
  assert.equal(p2.endIndex, 20);
  assert.equal(p2.hasPrev, true);
  assert.equal(p2.hasNext, true);

  const p3 = paginateItems(sample, 99, 10);
  assert.equal(p3.currentPage, 3);
  assert.equal(p3.items.length, 8);
  assert.equal(p3.startIndex, 21);
  assert.equal(p3.endIndex, 28);
  assert.equal(p3.hasNext, false);

  const empty = paginateItems([], 2, 10);
  assert.equal(empty.items.length, 0);
  assert.equal(empty.currentPage, 1);
  assert.equal(empty.totalPages, 1);
  assert.equal(empty.startIndex, 0);
  assert.equal(empty.endIndex, 0);
});
