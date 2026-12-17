import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { COMPANY_INFO, PRODUCTS } from '../data/catalog';
import type { AppView, CartItem, OrderFormValues, OrderRecord, Product } from '../types/store';
import {
  calculateCartTotals,
  evaluateVoucherCode,
  formatVnd,
  FREE_SHIPPING_THRESHOLD,
  PROMO_VOUCHERS,
  validateOrderForm,
} from '../utils/storeLogic';
import { ProductVisual } from './BrandVisuals';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onAddItem: (productId: string) => void;
  onProceedToCheckout: () => void;
  onSelectProduct: (productId: string) => void;
}

const CROSS_SELL_IDS = [
  'day-nhay-mang-cat6-commscope',
  'thanh-nguon-pdu-6-cong',
  'day-nhay-quang-sm-lc-lc',
  'odf-24fo-lap-rack',
];

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onAddItem,
  onProceedToCheckout,
  onSelectProduct,
}) => {
  const productMap = useMemo(() => new Map(PRODUCTS.map((p) => [p.id, p])), []);
  const totals = useMemo(
    () => calculateCartTotals(items, productMap, false, 'standard'),
    [items, productMap]
  );

  const crossSellProducts = useMemo(() => {
    const inCart = new Set(items.map((it) => it.productId));
    return CROSS_SELL_IDS.map((id) => productMap.get(id))
      .filter((p): p is Product => Boolean(p && !inCart.has(p.id)))
      .slice(0, 2);
  }, [items, productMap]);

  if (!isOpen) return null;

  const freeShipProgress = Math.min(
    100,
    Math.round((totals.netSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng của bạn"
    >
      <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 w-full max-w-[450px] bg-white h-full flex flex-col shadow-2xl">
        <div className="px-5 py-4 border-b border-zinc-200 flex items-center justify-between bg-zinc-50">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-[#D7150E]" />
            <h2 className="font-display text-base font-extrabold text-zinc-900">
              Giỏ hàng ({totals.totalQuantity})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng giỏ hàng"
            className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/70 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2-Stage Live CRO Incentive Progress Bar */}
        {items.length > 0 && (
          <div className="px-5 py-3 bg-[#0B0F17] text-white space-y-2">
            <div className="flex items-center justify-between text-xs">
              {totals.freeShippingEligible ? (
                <span className="font-semibold text-emerald-400">
                  ✓ Đã mở khóa Miễn phí giao hàng toàn quốc!
                </span>
              ) : (
                <span className="text-zinc-200">
                  Thêm{' '}
                  <strong className="text-red-400 tabular-nums">
                    {formatVnd(totals.amountToFreeShipping)}
                  </strong>{' '}
                  để Miễn phí giao hàng
                </span>
              )}
              <span className="font-mono-tech text-[11px] text-zinc-400 tabular-nums">
                {freeShipProgress}%
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  totals.freeShippingEligible ? 'bg-emerald-400' : 'bg-[#D7150E]'
                }`}
                style={{ width: `${freeShipProgress}%` }}
              />
            </div>

            {totals.nextVolumeTier ? (
              <div className="text-[11px] text-zinc-300">
                {totals.volumeDiscountPercent > 0 ? (
                  <>
                    Đang giảm <strong className="text-emerald-400">{totals.volumeDiscountPercent}%</strong> theo SL · Thêm{' '}
                    <strong className="text-white">{totals.unitsToNextTier} SP</strong> để giảm{' '}
                    <strong className="text-red-400">{totals.nextVolumeTier.discountPercent}%</strong>
                  </>
                ) : (
                  <>
                    Thêm <strong className="text-white">{totals.unitsToNextTier} SP</strong> nữa để nhận{' '}
                    <strong className="text-red-400">
                      giảm tự động {totals.nextVolumeTier.discountPercent}%
                    </strong>
                  </>
                )}
              </div>
            ) : (
              <div className="text-[11px] font-semibold text-emerald-400">
                ✓ Đã đạt mức chiết khấu số lượng tối đa 8%!
              </div>
            )}
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingCart className="w-12 h-12 text-zinc-300 mx-auto mb-3" />
              <p className="text-sm font-bold text-zinc-700">Giỏ hàng đang trống</p>
              <p className="text-xs text-zinc-500 mt-1">
                Thêm cáp mạng, tủ rack, thiết bị mạng hoặc chọn gói Combo để tiết kiệm đến 8%.
              </p>
            </div>
          ) : (
            <>
              {items.map((item) => {
                const prod = productMap.get(item.productId);
                if (!prod) return null;
                return (
                  <div
                    key={item.productId}
                    className="flex gap-3 p-3 rounded-xl border border-zinc-200 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(prod.id);
                      }}
                      className="w-18 h-16 bg-zinc-50 border border-zinc-100 rounded-lg p-1 shrink-0 cursor-pointer"
                    >
                      <ProductVisual variant={prod.visual} alt={prod.name} />
                    </button>
                    <div className="flex-1 min-w-0">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProduct(prod.id);
                        }}
                        className="text-xs font-bold text-zinc-900 hover:text-[#D7150E] line-clamp-2 text-left cursor-pointer"
                      >
                        {prod.name}
                      </button>
                      <div className="text-[11px] text-zinc-400 font-mono-tech mt-0.5">
                        {prod.sku}
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="text-sm font-extrabold text-[#D7150E] tabular-nums">
                          {formatVnd(prod.price)}
                        </span>

                        <div className="flex items-center gap-1.5">
                          <div className="flex items-center border border-zinc-200 rounded-md">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(prod.id, item.quantity - 1)}
                              aria-label={`Giảm số lượng ${prod.name}`}
                              className="w-6 h-6 flex items-center justify-center text-zinc-600 hover:bg-zinc-100 cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-bold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(prod.id, item.quantity + 1)}
                              aria-label={`Tăng số lượng ${prod.name}`}
                              className="w-6 h-6 flex items-center justify-center text-zinc-600 hover:bg-zinc-100 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(prod.id)}
                            aria-label={`Xóa ${prod.name}`}
                            className="p-1 text-zinc-400 hover:text-[#D7150E] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Smart Cross-Sell Accessories inside Cart Drawer */}
              {crossSellProducts.length > 0 && (
                <div className="pt-3 border-t border-zinc-200 space-y-2.5">
                  <div className="text-xs font-bold text-zinc-700">
                    Thường mua kèm cho công trình:
                  </div>
                  {crossSellProducts.map((cs) => (
                    <div
                      key={cs.id}
                      className="flex items-center gap-2.5 p-2.5 rounded-lg bg-zinc-50 border border-zinc-200/80"
                    >
                      <div className="w-11 h-10 bg-white rounded border border-zinc-100 p-0.5 shrink-0">
                        <ProductVisual variant={cs.visual} alt={cs.name} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-zinc-800 line-clamp-1">
                          {cs.name}
                        </div>
                        <div className="text-xs font-bold text-[#D7150E] tabular-nums">
                          {formatVnd(cs.price)}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onAddItem(cs.id)}
                        aria-label={`Mua kèm ${cs.name}`}
                        className="px-2.5 py-1.5 rounded-md bg-white border border-zinc-300 hover:border-[#D7150E] hover:text-[#D7150E] text-xs font-bold shrink-0 cursor-pointer"
                      >
                        + Thêm
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-5 border-t border-zinc-200 bg-zinc-50 space-y-2.5">
            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between text-zinc-600">
                <span>Tạm tính ({totals.totalQuantity} SP):</span>
                <span className="font-semibold text-zinc-900 tabular-nums">
                  {formatVnd(totals.subtotal)}
                </span>
              </div>
              {totals.volumeDiscountAmount > 0 && (
                <div className="flex items-center justify-between text-emerald-700 font-semibold">
                  <span>Chiết khấu số lượng (-{totals.volumeDiscountPercent}%):</span>
                  <span className="tabular-nums">-{formatVnd(totals.volumeDiscountAmount)}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-sm pt-1.5 border-t border-zinc-200">
                <span className="text-zinc-800 font-bold">Tổng tạm tính:</span>
                <span className="font-display text-lg font-extrabold text-[#D7150E] tabular-nums">
                  {formatVnd(totals.netSubtotal)}
                </span>
              </div>
            </div>
            {totals.totalSavings > 0 && (
              <div className="text-[11px] font-semibold text-emerald-700">
                ✓ Tổng tiết kiệm ước tính: {formatVnd(totals.totalSavings)} (có thể nhập thêm mã ưu đãi ở bước thanh toán)
              </div>
            )}
            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full py-3 rounded-xl bg-[#D7150E] hover:bg-[#A80F0A] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Tiến hành đặt hàng &amp; nhập mã giảm giá</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

interface CheckoutViewProps {
  items: CartItem[];
  orderHistory: OrderRecord[];
  onUpdateQty: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onPlaceOrder: (order: OrderRecord) => void;
  onNavigate: (view: AppView) => void;
}

const DEFAULT_FORM: OrderFormValues = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  city: 'Hà Nội',
  note: '',
  shippingMode: 'express',
  paymentMethod: 'bank',
  includeVat: false,
  companyName: '',
  taxCode: '',
};

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  items,
  orderHistory,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onNavigate,
}) => {
  const [form, setForm] = useState<OrderFormValues>(DEFAULT_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [voucherInput, setVoucherInput] = useState('');
  const [appliedVoucher, setAppliedVoucher] = useState('');
  const [voucherFeedback, setVoucherFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const productMap = useMemo(() => new Map(PRODUCTS.map((p) => [p.id, p])), []);
  const totals = useMemo(
    () => calculateCartTotals(items, productMap, form.includeVat, form.shippingMode, appliedVoucher),
    [items, productMap, form.includeVat, form.shippingMode, appliedVoucher]
  );

  const handleApplyVoucher = (codeToApply?: string) => {
    const raw = (codeToApply ?? voucherInput).trim().toUpperCase();
    if (!raw) {
      setAppliedVoucher('');
      setVoucherFeedback(null);
      return;
    }
    const eligible = Math.max(0, totals.subtotal - totals.volumeDiscountAmount);
    const res = evaluateVoucherCode(raw, eligible);
    setVoucherInput(raw);
    if (res.valid) {
      setAppliedVoucher(res.code);
      setVoucherFeedback({ ok: true, text: res.message });
    } else {
      setAppliedVoucher('');
      setVoucherFeedback({ ok: false, text: res.message });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateOrderForm(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0 || items.length === 0) return;

    const orderCode = `HLT-${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date();
    const createdAt = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')} · ${String(now.getDate()).padStart(2, '0')}/${String(
      now.getMonth() + 1
    ).padStart(2, '0')}/${now.getFullYear()}`;

    const record: OrderRecord = {
      orderCode,
      createdAt,
      items: items
        .map((it) => {
          const p = productMap.get(it.productId) as Product | undefined;
          if (!p) return null;
          return {
            productId: p.id,
            name: p.name,
            sku: p.sku,
            price: p.price,
            quantity: it.quantity,
          };
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x)),
      customer: { ...form },
      subtotal: totals.subtotal,
      volumeDiscountAmount: totals.volumeDiscountAmount,
      voucherCode: totals.voucherCode || undefined,
      voucherDiscountAmount: totals.voucherDiscountAmount,
      vatAmount: totals.vatAmount,
      shippingFee: totals.shippingFee,
      total: totals.total,
      hasContactItems: totals.hasContactItems,
    };

    onPlaceOrder(record);
    setConfirmedOrder(record);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-[840px] mx-auto px-4 py-10">
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 text-emerald-700 mb-4">
            <CheckCircle2 className="w-10 h-10 shrink-0" />
            <div>
              <h1 className="font-display text-xl font-extrabold text-zinc-900">
                Đặt hàng thành công — Mã đơn #{confirmedOrder.orderCode}
              </h1>
              <p className="text-xs text-zinc-500 mt-0.5">
                Thời gian tiếp nhận: {confirmedOrder.createdAt} · Kinh doanh Hulatech sẽ xác nhận
                trong 10 phút.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-xs space-y-1">
            <div>
              <div className="font-bold text-zinc-900 mb-1">Thông tin người nhận</div>
              <div>{confirmedOrder.customer.fullName}</div>
              <div>SĐT: {confirmedOrder.customer.phone}</div>
              <div>
                Địa chỉ: {confirmedOrder.customer.address}, {confirmedOrder.customer.city}
              </div>
              {confirmedOrder.customer.includeVat && (
                <div className="mt-1 text-[#D7150E] font-semibold">
                  Xuất VAT: {confirmedOrder.customer.companyName} (MST: {confirmedOrder.customer.taxCode})
                </div>
              )}
            </div>
            <div>
              <div className="font-bold text-zinc-900 mb-1">Thanh toán chuyển khoản</div>
              <div>{COMPANY_INFO.bankName}</div>
              <div className="font-mono-tech font-bold text-[#D7150E]">
                STK: {COMPANY_INFO.bankAccount}
              </div>
              <div>Chủ TK: {COMPANY_INFO.bankHolder}</div>
              <div>Nội dung: Thanh toan {confirmedOrder.orderCode}</div>
            </div>
          </div>

          <div className="mt-5 border border-zinc-200 rounded-xl divide-y divide-zinc-100">
            {confirmedOrder.items.map((it) => (
              <div key={it.productId} className="px-4 py-3 flex items-center justify-between gap-3 text-xs">
                <div>
                  <div className="font-bold text-zinc-800">{it.name}</div>
                  <div className="text-zinc-500 font-mono-tech">
                    Mã: {it.sku} × {it.quantity}
                  </div>
                </div>
                <div className="font-bold text-zinc-900 tabular-nums shrink-0">
                  {it.price !== null ? formatVnd(it.price * it.quantity) : 'Liên hệ báo giá'}
                </div>
              </div>
            ))}
            <div className="px-4 py-3 bg-zinc-50 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span>Tạm tính:</span>
                <span className="font-semibold tabular-nums">{formatVnd(confirmedOrder.subtotal)}</span>
              </div>
              {(confirmedOrder.volumeDiscountAmount ?? 0) > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Chiết khấu số lượng B2B:</span>
                  <span className="tabular-nums">
                    -{formatVnd(confirmedOrder.volumeDiscountAmount ?? 0)}
                  </span>
                </div>
              )}
              {(confirmedOrder.voucherDiscountAmount ?? 0) > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Mã ưu đãi ({confirmedOrder.voucherCode}):</span>
                  <span className="tabular-nums">
                    -{formatVnd(confirmedOrder.voucherDiscountAmount ?? 0)}
                  </span>
                </div>
              )}
              {confirmedOrder.vatAmount > 0 && (
                <div className="flex justify-between">
                  <span>Thuế GTGT (VAT 10%):</span>
                  <span className="font-semibold tabular-nums">{formatVnd(confirmedOrder.vatAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Phí vận chuyển:</span>
                <span className="font-semibold tabular-nums">
                  {confirmedOrder.shippingFee === 0 ? 'Miễn phí' : formatVnd(confirmedOrder.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#D7150E] pt-2 border-t border-zinc-200">
                <span>Tổng thanh toán:</span>
                <span className="tabular-nums">{formatVnd(confirmedOrder.total)}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ type: 'home' })}
              className="px-5 py-2.5 rounded-xl bg-[#D7150E] hover:bg-[#A80F0A] text-white text-sm font-bold cursor-pointer"
            >
              Tiếp tục mua sắm
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'catalog', title: 'Tất cả sản phẩm' })}
              className="px-5 py-2.5 rounded-xl border border-zinc-300 text-zinc-700 hover:border-[#D7150E] hover:text-[#D7150E] text-sm font-semibold cursor-pointer"
            >
              Xem thêm thiết bị mạng
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-6">
      <nav aria-label="Đường dẫn" className="flex items-center gap-1.5 text-xs text-zinc-500 mb-4">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'home' })}
          className="hover:text-[#D7150E] cursor-pointer"
        >
          Trang chủ
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-semibold text-zinc-800">Giỏ hàng &amp; Thanh toán</span>
      </nav>

      {items.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-2xl p-10 text-center">
          <ShoppingCart className="w-12 h-12 text-zinc-300 mx-auto mb-3" />
          <h1 className="font-display text-lg font-extrabold text-zinc-900">Giỏ hàng của bạn đang trống</h1>
          <p className="text-sm text-zinc-500 mt-1">
            Hãy lựa chọn sản phẩm hoặc gói Combo công trình để đặt hàng nhanh.
          </p>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'catalog', title: 'Tất cả sản phẩm' })}
            className="mt-5 px-6 py-2.5 rounded-xl bg-[#D7150E] hover:bg-[#A80F0A] text-white text-sm font-bold cursor-pointer"
          >
            Khám phá danh mục sản phẩm
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-[1fr_430px] gap-6 items-start">
          {/* Left: Customer, Shipping, VAT & Payment Details */}
          <div className="bg-white border border-zinc-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div>
              <h1 className="font-display text-xl font-extrabold text-zinc-900">
                Thông tin giao hàng &amp; thanh toán
              </h1>
              <p className="text-xs text-zinc-500 mt-0.5">
                Đầy đủ chứng chỉ CO/CQ và hóa đơn VAT điện tử cho doanh nghiệp &amp; dự án.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="order-name" className="block text-xs font-bold text-zinc-700 mb-1">
                  Họ và tên người nhận *
                </label>
                <input
                  id="order-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                  placeholder="Nguyễn Văn A"
                  className="w-full px-3 py-2.5 rounded-lg border border-zinc-300 text-sm focus:outline-none focus:border-[#D7150E]"
                />
                {errors.fullName && <p className="text-xs text-[#D7150E] mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="order-phone" className="block text-xs font-bold text-zinc-700 mb-1">
                  Số điện thoại *
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  placeholder="0973 464 486"
                  className="w-full px-3 py-2.5 rounded-lg border border-zinc-300 text-sm focus:outline-none focus:border-[#D7150E]"
                />
                {errors.phone && <p className="text-xs text-[#D7150E] mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="order-email" className="block text-xs font-bold text-zinc-700 mb-1">
                  Email nhận hóa đơn / CO-CQ
                </label>
                <input
                  id="order-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="ketoan@congty.vn"
                  className="w-full px-3 py-2.5 rounded-lg border border-zinc-300 text-sm focus:outline-none focus:border-[#D7150E]"
                />
                {errors.email && <p className="text-xs text-[#D7150E] mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="order-city" className="block text-xs font-bold text-zinc-700 mb-1">
                  Tỉnh / Thành phố *
                </label>
                <select
                  id="order-city"
                  value={form.city}
                  onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-lg border border-zinc-300 text-sm bg-white focus:outline-none focus:border-[#D7150E]"
                >
                  <option value="Hà Nội">Hà Nội</option>
                  <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                  <option value="Đà Nẵng">Đà Nẵng</option>
                  <option value="Hải Phòng">Hải Phòng</option>
                  <option value="Bắc Ninh">Bắc Ninh</option>
                  <option value="Bình Dương">Bình Dương</option>
                  <option value="Tỉnh/Thành khác">Tỉnh/Thành khác</option>
                </select>
                {errors.city && <p className="text-xs text-[#D7150E] mt-1">{errors.city}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="order-address" className="block text-xs font-bold text-zinc-700 mb-1">
                Địa chỉ nhận hàng / Công trình *
              </label>
              <input
                id="order-address"
                type="text"
                value={form.address}
                onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                placeholder="Số nhà, đường, phường/xã, quận/huyện..."
                className="w-full px-3 py-2.5 rounded-lg border border-zinc-300 text-sm focus:outline-none focus:border-[#D7150E]"
              />
              {errors.address && <p className="text-xs text-[#D7150E] mt-1">{errors.address}</p>}
            </div>

            {/* VAT Invoice Toggle */}
            <div className="p-4 rounded-xl border border-zinc-200 bg-zinc-50 space-y-3">
              <label className="flex items-center gap-2.5 text-sm font-bold text-zinc-900 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.includeVat}
                  onChange={(e) => setForm((f) => ({ ...f, includeVat: e.target.checked }))}
                  className="w-4 h-4 accent-[#D7150E]"
                />
                <Building2 className="w-4 h-4 text-[#D7150E]" />
                <span>Xuất hóa đơn GTGT (VAT +10%) cho doanh nghiệp</span>
              </label>

              {form.includeVat && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label htmlFor="vat-company" className="block text-xs font-semibold text-zinc-700 mb-1">
                      Tên công ty *
                    </label>
                    <input
                      id="vat-company"
                      type="text"
                      value={form.companyName}
                      onChange={(e) => setForm((f) => ({ ...f, companyName: e.target.value }))}
                      placeholder="Công ty TNHH..."
                      className="w-full px-3 py-2 rounded-lg border border-zinc-300 bg-white text-sm focus:outline-none focus:border-[#D7150E]"
                    />
                    {errors.companyName && (
                      <p className="text-xs text-[#D7150E] mt-1">{errors.companyName}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="vat-tax" className="block text-xs font-semibold text-zinc-700 mb-1">
                      Mã số thuế *
                    </label>
                    <input
                      id="vat-tax"
                      type="text"
                      value={form.taxCode}
                      onChange={(e) => setForm((f) => ({ ...f, taxCode: e.target.value }))}
                      placeholder="0111581166"
                      className="w-full px-3 py-2 rounded-lg border border-zinc-300 bg-white text-sm font-mono-tech focus:outline-none focus:border-[#D7150E]"
                    />
                    {errors.taxCode && (
                      <p className="text-xs text-[#D7150E] mt-1">{errors.taxCode}</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Shipping & Payment Methods */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="text-xs font-bold text-zinc-800 flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#D7150E]" />
                  Hình thức vận chuyển
                </div>
                <label className="flex items-start gap-2 p-3 rounded-lg border border-zinc-200 cursor-pointer has-[:checked]:border-[#D7150E] has-[:checked]:bg-[#FEF2F2]/40">
                  <input
                    type="radio"
                    name="shippingMode"
                    checked={form.shippingMode === 'express'}
                    onChange={() => setForm((f) => ({ ...f, shippingMode: 'express' }))}
                    className="mt-0.5 accent-[#D7150E]"
                  />
                  <span className="text-xs">
                    <strong className="block text-zinc-900">Giao hỏa tốc 2–3h (Nội thành HN)</strong>
                    <span className="text-zinc-500">Miễn phí với đơn từ 5 triệu</span>
                  </span>
                </label>
                <label className="flex items-start gap-2 p-3 rounded-lg border border-zinc-200 cursor-pointer has-[:checked]:border-[#D7150E] has-[:checked]:bg-[#FEF2F2]/40">
                  <input
                    type="radio"
                    name="shippingMode"
                    checked={form.shippingMode === 'standard'}
                    onChange={() => setForm((f) => ({ ...f, shippingMode: 'standard' }))}
                    className="mt-0.5 accent-[#D7150E]"
                  />
                  <span className="text-xs">
                    <strong className="block text-zinc-900">Giao tiêu chuẩn toàn quốc (1–3 ngày)</strong>
                    <span className="text-zinc-500">Gửi chành xe / chuyển phát nhanh</span>
                  </span>
                </label>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-zinc-800 flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-[#D7150E]" />
                  Phương thức thanh toán
                </div>
                {[
                  { id: 'bank', title: 'Chuyển khoản ngân hàng', desc: 'Tài khoản công ty Techcombank' },
                  { id: 'cod', title: 'Thanh toán khi nhận hàng (COD)', desc: 'Kiểm tra hàng nguyên seal trước khi trả' },
                  { id: 'b2b', title: 'Thanh toán theo hợp đồng dự án', desc: 'Áp dụng cho khách hàng doanh nghiệp' },
                ].map((m) => (
                  <label
                    key={m.id}
                    className="flex items-start gap-2 p-2.5 rounded-lg border border-zinc-200 cursor-pointer has-[:checked]:border-[#D7150E] has-[:checked]:bg-[#FEF2F2]/40"
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={form.paymentMethod === m.id}
                      onChange={() =>
                        setForm((f) => ({
                          ...f,
                          paymentMethod: m.id as OrderFormValues['paymentMethod'],
                        }))
                      }
                      className="mt-0.5 accent-[#D7150E]"
                    />
                    <span className="text-xs">
                      <strong className="block text-zinc-900">{m.title}</strong>
                      <span className="text-zinc-500">{m.desc}</span>
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="order-note" className="block text-xs font-bold text-zinc-700 mb-1">
                Ghi chú đơn hàng (Yêu cầu CO/CQ, thời gian giao...)
              </label>
              <textarea
                id="order-note"
                rows={2}
                value={form.note}
                onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
                placeholder="VD: Gửi kèm bản cứng CO/CQ có dấu đỏ..."
                className="w-full px-3 py-2 rounded-lg border border-zinc-300 text-sm focus:outline-none focus:border-[#D7150E]"
              />
            </div>
          </div>

          {/* Right: Order Summary + Voucher Engine */}
          <div className="bg-white border border-zinc-200 rounded-2xl p-5 sticky top-24 space-y-4">
            <h2 className="font-display text-base font-extrabold text-zinc-900 pb-3 border-b border-zinc-100">
              Đơn hàng của bạn ({totals.totalQuantity} sản phẩm)
            </h2>

            <div className="space-y-3 max-h-[260px] overflow-y-auto pr-1">
              {items.map((item) => {
                const prod = productMap.get(item.productId);
                if (!prod) return null;
                return (
                  <div key={item.productId} className="flex gap-2.5 text-xs pb-3 border-b border-zinc-100 last:border-b-0">
                    <div className="w-14 h-12 border border-zinc-100 rounded p-1 shrink-0 bg-zinc-50">
                      <ProductVisual variant={prod.visual} alt={prod.name} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-zinc-800 line-clamp-2">{prod.name}</div>
                      <div className="mt-1.5 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(prod.id, item.quantity - 1)}
                            className="w-5 h-5 rounded border border-zinc-200 flex items-center justify-center cursor-pointer"
                          >
                            −
                          </button>
                          <span className="font-bold tabular-nums">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(prod.id, item.quantity + 1)}
                            className="w-5 h-5 rounded border border-zinc-200 flex items-center justify-center cursor-pointer"
                          >
                            +
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(prod.id)}
                            aria-label={`Xóa ${prod.name}`}
                            className="ml-1 text-zinc-400 hover:text-[#D7150E] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="font-bold text-[#D7150E] tabular-nums">
                          {prod.price !== null ? formatVnd(prod.price * item.quantity) : 'Liên hệ'}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Interactive Promo Voucher Box */}
            <div className="pt-3 border-t border-zinc-200 space-y-2">
              <label htmlFor="voucher-code-input" className="text-xs font-bold text-zinc-800 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-[#D7150E]" />
                <span>Mã ưu đãi doanh nghiệp</span>
              </label>
              <div className="flex gap-2">
                <input
                  id="voucher-code-input"
                  type="text"
                  value={voucherInput}
                  onChange={(e) => setVoucherInput(e.target.value.toUpperCase())}
                  placeholder="Nhập mã (VD: HULATECH5)"
                  className="flex-1 px-3 py-2 rounded-lg border border-zinc-300 text-xs font-mono-tech uppercase focus:outline-none focus:border-[#D7150E]"
                />
                <button
                  type="button"
                  onClick={() => handleApplyVoucher()}
                  className="px-3.5 py-2 rounded-lg bg-[#0B0F17] hover:bg-[#D7150E] text-white text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Áp dụng
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PROMO_VOUCHERS.map((v) => (
                  <button
                    key={v.code}
                    type="button"
                    onClick={() => handleApplyVoucher(v.code)}
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-mono-tech font-semibold transition-colors cursor-pointer ${
                      appliedVoucher === v.code
                        ? 'bg-[#FEF2F2] border-[#D7150E] text-[#D7150E]'
                        : 'bg-zinc-50 border-zinc-200 text-zinc-700 hover:border-[#D7150E]'
                    }`}
                  >
                    {v.code} (-{v.percentOff}%)
                  </button>
                ))}
              </div>
              {voucherFeedback && (
                <p
                  className={`text-[11px] font-semibold ${
                    voucherFeedback.ok ? 'text-emerald-700' : 'text-[#D7150E]'
                  }`}
                >
                  {voucherFeedback.text}
                </p>
              )}
            </div>

            <div className="pt-3 border-t border-zinc-200 space-y-2 text-xs">
              <div className="flex justify-between text-zinc-600">
                <span>Tạm tính:</span>
                <span className="font-semibold text-zinc-900 tabular-nums">
                  {formatVnd(totals.subtotal)}
                </span>
              </div>
              {totals.volumeDiscountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Chiết khấu số lượng (-{totals.volumeDiscountPercent}%):</span>
                  <span className="tabular-nums">-{formatVnd(totals.volumeDiscountAmount)}</span>
                </div>
              )}
              {totals.voucherDiscountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Mã ưu đãi ({totals.voucherCode}):</span>
                  <span className="tabular-nums">-{formatVnd(totals.voucherDiscountAmount)}</span>
                </div>
              )}
              {form.includeVat && (
                <div className="flex justify-between text-zinc-600">
                  <span>Thuế GTGT (VAT 10%):</span>
                  <span className="font-semibold text-zinc-900 tabular-nums">
                    {formatVnd(totals.vatAmount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-zinc-600">
                <span>Phí vận chuyển:</span>
                <span className="font-semibold text-zinc-900 tabular-nums">
                  {totals.shippingFee === 0 ? 'Miễn phí' : formatVnd(totals.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-2.5 border-t border-zinc-200">
                <span className="text-sm font-bold text-zinc-900">Tổng thanh toán:</span>
                <span className="font-display text-2xl font-extrabold text-[#D7150E] tabular-nums">
                  {formatVnd(totals.total)}
                </span>
              </div>
              {totals.totalSavings > 0 && (
                <div className="text-[11px] font-semibold text-emerald-700 text-right tabular-nums">
                  Bạn tiết kiệm được tổng cộng {formatVnd(totals.totalSavings)}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#D7150E] hover:bg-[#A80F0A] text-white text-sm font-bold transition-colors shadow-md shadow-[#D7150E]/20 cursor-pointer"
            >
              Xác nhận đặt hàng ngay
            </button>

            <div className="flex items-center justify-center gap-3 text-[11px] text-zinc-500 pt-1">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Chính hãng CO/CQ
              </span>
              <span>·</span>
              <span>Đổi trả 7 ngày</span>
            </div>
          </div>
        </form>
      )}

      {/* Past Orders History */}
      {orderHistory.length > 0 && (
        <section className="mt-8 bg-white border border-zinc-200 rounded-2xl p-5">
          <h2 className="text-sm font-extrabold text-zinc-900 flex items-center gap-2 mb-3">
            <Package className="w-4 h-4 text-[#D7150E]" />
            Đơn hàng gần đây của bạn ({orderHistory.length})
          </h2>
          <div className="divide-y divide-zinc-100">
            {orderHistory.slice(0, 5).map((ord) => (
              <div key={ord.orderCode} className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-mono-tech font-bold text-[#D7150E]">#{ord.orderCode}</span>
                  <span className="text-zinc-400 mx-2">·</span>
                  <span className="text-zinc-700 font-medium">{ord.customer.fullName}</span>
                  <span className="text-zinc-400 mx-2">·</span>
                  <span className="text-zinc-500">{ord.createdAt}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-emerald-700 font-semibold">Đã tiếp nhận</span>
                  <span className="font-bold text-zinc-900 tabular-nums">{formatVnd(ord.total)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
