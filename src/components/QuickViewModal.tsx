import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
} from 'lucide-react';
import type { Product } from '../types/store';
import {
  calculateDiscountPercent,
  formatVnd,
  getVolumeTierDiscount,
  VOLUME_TIERS,
} from '../utils/storeLogic';
import { ProductVisual } from './BrandVisuals';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (productId: string, quantity: number) => void;
  onBuyNow: (productId: string, quantity: number) => void;
  onOpenDetail: (productId: string) => void;
  onOpenQuote: (productName: string) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
  onOpenDetail,
  onOpenQuote,
}) => {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const discountPct = calculateDiscountPercent(product.price, product.originalPrice);
  const { currentTier } = getVolumeTierDiscount(quantity);
  const effectiveUnitPrice =
    product.price !== null
      ? Math.round(product.price * (1 - currentTier.discountPercent / 100))
      : null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Xem nhanh ${product.name}`}
    >
      <div className="bg-white rounded-2xl border border-zinc-200 shadow-2xl w-full max-w-[880px] overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-5 py-3.5 border-b border-zinc-200 flex items-center justify-between bg-zinc-50">
          <div className="text-xs font-semibold text-zinc-500">
            Xem nhanh thông số · <span className="font-mono-tech text-zinc-900">{product.sku}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng xem nhanh"
            className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/70 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 overflow-y-auto">
          {/* Left Visual */}
          <div className="md:col-span-5 space-y-3">
            <div className="relative aspect-[4/3] bg-[#F8F9FB] border border-zinc-200 rounded-xl p-5 flex items-center justify-center">
              {discountPct && (
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#D7150E] text-white text-xs font-bold tabular-nums">
                  -{discountPct}%
                </span>
              )}
              <ProductVisual variant={product.visual} alt={product.name} />
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/80 space-y-2 text-xs text-zinc-600">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#D7150E] shrink-0" />
                <span>Giao hỏa tốc 2–3h tại Hà Nội · Toàn quốc 1–3 ngày</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D7150E] shrink-0" />
                <span>Chính hãng {product.brand} · Đầy đủ CO/CQ &amp; VAT</span>
              </div>
            </div>
          </div>

          {/* Right Purchase & Volume Tier Module */}
          <div className="md:col-span-7 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <span className="font-bold text-zinc-800">{product.brand}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-zinc-800">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {product.rating.toFixed(1)}
                </span>
                <span>·</span>
                <span className="text-emerald-700 font-semibold inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Sẵn kho
                </span>
              </div>

              <h2 className="font-display text-xl font-extrabold text-zinc-900 mt-1.5 leading-snug">
                {product.name}
              </h2>

              <div className="mt-3 flex items-baseline gap-2.5">
                <span className="font-display text-2xl font-extrabold text-[#D7150E] tabular-nums">
                  {formatVnd(effectiveUnitPrice)}
                </span>
                {product.originalPrice && product.price !== null && (
                  <span className="text-sm text-zinc-400 line-through tabular-nums">
                    {formatVnd(product.originalPrice)}
                  </span>
                )}
                {currentTier.discountPercent > 0 && (
                  <span className="text-xs font-bold text-emerald-700">
                    (Đã giảm thêm {currentTier.discountPercent}% theo SL)
                  </span>
                )}
              </div>

              {/* Clickable Volume Discount Tiers */}
              {product.price !== null && (
                <div className="mt-4">
                  <div className="text-xs font-bold text-zinc-700 mb-2">
                    Chiết khấu mua theo số lượng (chọn nhanh):
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {VOLUME_TIERS.map((tier) => {
                      const active = currentTier.minQty === tier.minQty;
                      return (
                        <button
                          key={tier.label}
                          type="button"
                          onClick={() => setQuantity(tier.minQty)}
                          className={`p-2 rounded-lg border text-center transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#FEF2F2] border-[#D7150E] text-[#D7150E]'
                              : 'bg-white border-zinc-200 text-zinc-700 hover:border-zinc-400'
                          }`}
                        >
                          <div className="text-xs font-extrabold">{tier.label}</div>
                          <div className="text-[11px] font-semibold mt-0.5">
                            {tier.discountPercent > 0 ? `-${tier.discountPercent}%` : 'Giá chuẩn'}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Highlights */}
              <ul className="mt-4 space-y-1.5 text-xs text-zinc-600">
                {product.highlights.slice(0, 4).map((h) => (
                  <li key={h.label} className="flex gap-1.5">
                    <span className="text-[#D7150E] font-bold">•</span>
                    <span>
                      <strong className="text-zinc-800">{h.label}:</strong> {h.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-zinc-200 space-y-3">
              {product.price !== null ? (
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center border border-zinc-300 rounded-lg bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Giảm số lượng xem nhanh"
                      className="w-9 h-10 flex items-center justify-center text-zinc-600 hover:bg-zinc-100 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-bold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Tăng số lượng xem nhanh"
                      className="w-9 h-10 flex items-center justify-center text-zinc-600 hover:bg-zinc-100 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onBuyNow(product.id, quantity);
                      onClose();
                    }}
                    className="flex-1 py-2.5 px-4 rounded-lg bg-[#D7150E] hover:bg-[#A80F0A] text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Đặt mua ngay
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(product.id, quantity);
                      onClose();
                    }}
                    className="py-2.5 px-4 rounded-lg border border-zinc-900 text-zinc-900 hover:bg-zinc-900 hover:text-white text-sm font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Thêm giỏ</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenQuote(`${product.name} (${product.sku})`);
                  }}
                  className="w-full py-3 rounded-lg bg-[#D7150E] hover:bg-[#A80F0A] text-white text-sm font-bold cursor-pointer"
                >
                  Yêu cầu báo giá dự án ngay
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenDetail(product.id);
                }}
                className="w-full text-center text-xs font-bold text-zinc-600 hover:text-[#D7150E] inline-flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>Xem chi tiết đầy đủ, Datasheet PDF &amp; đánh giá</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
