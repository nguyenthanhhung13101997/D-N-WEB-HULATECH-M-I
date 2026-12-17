import React from 'react';
import { Check, Eye, Plus, ShoppingBag, Star, Truck } from 'lucide-react';
import type { Product } from '../types/store';
import {
  calculateDiscountPercent,
  calculateSavingsAmount,
  formatVnd,
} from '../utils/storeLogic';
import { ProductVisual } from './BrandVisuals';

interface ProductCardProps {
  product: Product;
  isCompared: boolean;
  onSelect: (productId: string) => void;
  onToggleCompare: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onRequestQuote: (productName: string) => void;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isCompared,
  onSelect,
  onToggleCompare,
  onAddToCart,
  onRequestQuote,
  onQuickView,
}) => {
  const discountPct = calculateDiscountPercent(product.price, product.originalPrice);
  const savingsVnd = calculateSavingsAmount(product.price, product.originalPrice);

  return (
    <article className="group bg-white border border-zinc-200/90 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:border-zinc-300 h-full">
      <div>
        {/* Product Image Stage */}
        <div className="relative aspect-[4/3] bg-[#F8F9FB] p-4 border-b border-zinc-100 overflow-hidden">
          {discountPct && (
            <span className="absolute top-3 left-3 z-10 px-2 py-0.5 bg-[#D7150E] text-white text-[11px] font-bold rounded tabular-nums">
              -{discountPct}%
            </span>
          )}

          {onQuickView && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              aria-label={`Xem nhanh ${product.name}`}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-lg bg-white/95 border border-zinc-200 text-zinc-600 hover:text-[#D7150E] hover:border-[#D7150E] flex items-center justify-center opacity-75 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity shadow-xs cursor-pointer"
              title="Xem nhanh"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={() => onSelect(product.id)}
            aria-label={`Xem chi tiết ${product.name}`}
            className="w-full h-full flex items-center justify-center cursor-pointer"
          >
            <ProductVisual
              variant={product.visual}
              alt={product.name}
              className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        </div>

        {/* Clean Unboxed Metadata + Title */}
        <div className="p-4 pb-2">
          <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-500 mb-1">
            <span className="font-semibold text-zinc-700 truncate">{product.brand}</span>
            <span className="font-mono-tech text-zinc-400 truncate">{product.sku}</span>
          </div>

          <h3 className="text-[14px] font-semibold text-zinc-900 leading-snug line-clamp-2 min-h-[40px]">
            <button
              type="button"
              onClick={() => onSelect(product.id)}
              className="text-left hover:text-[#D7150E] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>
        </div>
      </div>

      {/* Pricing, Savings & Direct Conversion Footer */}
      <div className="px-4 pb-4 pt-1 space-y-3">
        <div>
          <div className="flex items-baseline gap-2 min-h-[26px]">
            <span className="font-display text-lg font-extrabold text-[#D7150E] tabular-nums">
              {formatVnd(product.price)}
            </span>
            {product.originalPrice && product.price !== null && (
              <span className="text-xs text-zinc-400 line-through tabular-nums">
                {formatVnd(product.originalPrice)}
              </span>
            )}
          </div>
          <div className="min-h-[16px] mt-0.5 text-[11px]">
            {savingsVnd > 0 ? (
              <span className="block truncate text-emerald-700 font-semibold tabular-nums">
                Tiết kiệm {formatVnd(savingsVnd)} · Giảm thêm đến 8%
              </span>
            ) : product.price === null ? (
              <span className="block truncate text-zinc-500">Chiết khấu đại lý &amp; dự án theo số lượng</span>
            ) : (
              <span className="block truncate text-zinc-500">Giảm thêm 3%–8% khi mua từ 3 SP</span>
            )}
          </div>
        </div>

        {/* Rating + Sold + Shipping */}
        <div className="pt-2.5 border-t border-zinc-100 flex items-center justify-between text-[11.5px] text-zinc-500">
          <span className="inline-flex items-center gap-1 font-semibold text-zinc-700 tabular-nums">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
            <span className="text-zinc-400 font-normal">· Đã bán {product.soldCount.toLocaleString('vi-VN')}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-zinc-600 font-medium whitespace-nowrap">
            <Truck className="w-3.5 h-3.5 text-[#D7150E]" />
            {product.shippingLabel}
          </span>
        </div>

        {/* Always-Visible Primary Conversion Row */}
        <div className="flex items-center gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => {
              if (product.price === null) {
                onRequestQuote(product.name);
              } else {
                onAddToCart(product.id);
              }
            }}
            aria-label={
              product.price === null
                ? `Yêu cầu báo giá ${product.name}`
                : `Thêm ${product.name} vào giỏ hàng`
            }
            className="flex-1 py-2 px-3 rounded-lg bg-[#0B0F17] hover:bg-[#D7150E] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{product.price === null ? 'Nhận báo giá' : 'Thêm vào giỏ'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleCompare(product.id)}
            aria-pressed={isCompared}
            aria-label={`So sánh ${product.name}`}
            className={`py-2 px-2.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer ${
              isCompared
                ? 'bg-[#FEF2F2] border-[#D7150E] text-[#D7150E]'
                : 'bg-white border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-900'
            }`}
          >
            {isCompared ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            <span>{isCompared ? 'Đã chọn' : 'So sánh'}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
