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
  compactMobile?: boolean;
  onSelect: (productId: string) => void;
  onToggleCompare: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onRequestQuote: (productName: string) => void;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isCompared,
  compactMobile = false,
  onSelect,
  onToggleCompare,
  onAddToCart,
  onRequestQuote,
  onQuickView,
}) => {
  const discountPct = calculateDiscountPercent(product.price, product.originalPrice);
  const savingsVnd = calculateSavingsAmount(product.price, product.originalPrice);

  return (
    <article
      className={`group bg-white border border-[#E2E5EB] ${
        compactMobile ? 'rounded-xl sm:rounded-2xl' : 'rounded-2xl'
      } overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#DC0A0A]/45 h-full min-w-0`}
    >
      <div>
        {/* Product Image Stage (1:1 Square) */}
        <div
          className={`relative aspect-square bg-[#F5F6F8] ${
            compactMobile ? 'p-2.5 sm:p-4' : 'p-4'
          } border-b border-[#ECEEF2] overflow-hidden`}
        >
          {discountPct && (
            <span
              className={`absolute z-10 hlt-brand-gradient text-white font-bold rounded-md tabular-nums shadow-xs ${
                compactMobile
                  ? 'top-2 left-2 sm:top-3 sm:left-3 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-[11px]'
                  : 'top-3 left-3 px-2 py-0.5 text-[11px]'
              }`}
            >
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
              className={`absolute z-10 rounded-lg bg-white/95 border border-[#DCE0E8] text-zinc-600 hover:text-[#DC0A0A] hover:border-[#DC0A0A] flex items-center justify-center opacity-75 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity shadow-xs cursor-pointer ${
                compactMobile
                  ? 'top-2 right-2 sm:top-3 sm:right-3 w-7 h-7 sm:w-8 sm:h-8'
                  : 'top-3 right-3 w-8 h-8'
              }`}
              title="Xem nhanh"
            >
              <Eye className={compactMobile ? 'w-3.5 h-3.5 sm:w-4 sm:h-4' : 'w-4 h-4'} />
            </button>
          )}

          <button
            type="button"
            onClick={() => onSelect(product.id)}
            aria-label={`Xem chi tiết ${product.name}`}
            className="w-full h-full aspect-square flex items-center justify-center cursor-pointer"
          >
            <ProductVisual
              variant={product.visual}
              alt={product.name}
              className="w-full h-full aspect-square object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        </div>

        {/* Clean Unboxed Metadata + Title */}
        <div className={compactMobile ? 'p-2.5 pb-1.5 sm:p-4 sm:pb-2' : 'p-4 pb-2'}>
          <div
            className={`flex items-center justify-between gap-1.5 text-zinc-500 mb-1 ${
              compactMobile ? 'text-[10px] sm:text-[11px]' : 'text-[11px]'
            }`}
          >
            <span className="font-bold text-[#0B0C0E] truncate">{product.brand}</span>
            <span className="font-mono-tech text-zinc-400 truncate">{product.sku}</span>
          </div>

          <h3
            className={`font-semibold text-[#0B0C0E] leading-snug line-clamp-2 ${
              compactMobile
                ? 'text-[12.5px] sm:text-[14px] min-h-[34px] sm:min-h-[40px]'
                : 'text-[14px] min-h-[40px]'
            }`}
          >
            <button
              type="button"
              onClick={() => onSelect(product.id)}
              className="text-left hover:text-[#DC0A0A] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>
        </div>
      </div>

      {/* Pricing, Savings & Direct Conversion Footer */}
      <div
        className={
          compactMobile
            ? 'px-2.5 pb-2.5 pt-1 sm:px-4 sm:pb-4 space-y-2 sm:space-y-3'
            : 'px-4 pb-4 pt-1 space-y-3'
        }
      >
        <div>
          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 min-h-[24px] sm:min-h-[26px]">
            <span
              className={`font-display font-extrabold text-[#DC0A0A] tabular-nums ${
                compactMobile ? 'text-[14.5px] sm:text-lg' : 'text-lg'
              }`}
            >
              {formatVnd(product.price)}
            </span>
            {product.originalPrice && product.price !== null && (
              <span
                className={`text-zinc-400 line-through tabular-nums ${
                  compactMobile ? 'text-[10.5px] sm:text-xs' : 'text-xs'
                }`}
              >
                {formatVnd(product.originalPrice)}
              </span>
            )}
          </div>
          <div
            className={`min-h-[15px] sm:min-h-[16px] mt-0.5 ${
              compactMobile ? 'text-[10px] sm:text-[11px]' : 'text-[11px]'
            }`}
          >
            {savingsVnd > 0 ? (
              <span className="block truncate text-emerald-700 font-semibold tabular-nums">
                Tiết kiệm {formatVnd(savingsVnd)}
                <span className={compactMobile ? 'hidden sm:inline' : ''}> · Giảm thêm đến 8%</span>
              </span>
            ) : product.price === null ? (
              <span className="block truncate text-zinc-500">Chiết khấu đại lý &amp; dự án</span>
            ) : (
              <span className="block truncate text-zinc-500">Giảm 3%–8% từ 3 SP</span>
            )}
          </div>
        </div>

        {/* Rating + Sold + Shipping */}
        <div
          className={`pt-2 sm:pt-2.5 border-t border-zinc-100 flex items-center justify-between gap-1 text-zinc-500 ${
            compactMobile ? 'text-[10.5px] sm:text-[11.5px]' : 'text-[11.5px]'
          }`}
        >
          <span className="inline-flex items-center gap-0.5 sm:gap-1 font-semibold text-zinc-700 tabular-nums min-w-0 truncate">
            <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-amber-400 text-amber-400 shrink-0" />
            {product.rating.toFixed(1)}
            <span className="text-zinc-400 font-normal truncate">
              · <span className={compactMobile ? 'hidden sm:inline' : ''}>Đã bán </span>
              {product.soldCount.toLocaleString('vi-VN')}
            </span>
          </span>
          <span className="inline-flex items-center gap-0.5 sm:gap-1 text-zinc-600 font-medium whitespace-nowrap shrink-0">
            <Truck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#DC0A0A]" />
            {product.shippingLabel}
          </span>
        </div>

        {/* Always-Visible Primary Conversion Row */}
        <div className={`flex items-center pt-0.5 ${compactMobile ? 'gap-1.5 sm:gap-2' : 'gap-2'}`}>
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
            className={`flex-1 min-w-0 rounded-lg bg-[#0B0C0E] hover:bg-[#DC0A0A] text-white font-bold inline-flex items-center justify-center gap-1 sm:gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
              compactMobile
                ? 'py-1.5 sm:py-2 px-2 sm:px-3 text-[11px] sm:text-xs'
                : 'py-2 px-3 text-xs'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
            {compactMobile ? (
              <>
                <span className="sm:hidden">{product.price === null ? 'Báo giá' : 'Thêm giỏ'}</span>
                <span className="hidden sm:inline">
                  {product.price === null ? 'Nhận báo giá' : 'Thêm vào giỏ'}
                </span>
              </>
            ) : (
              <span>{product.price === null ? 'Nhận báo giá' : 'Thêm vào giỏ'}</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onToggleCompare(product.id)}
            aria-pressed={isCompared}
            aria-label={`So sánh ${product.name}`}
            title={isCompared ? 'Đã chọn so sánh' : 'So sánh sản phẩm'}
            className={`rounded-lg border font-semibold inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              compactMobile
                ? 'w-8 h-[30px] sm:w-auto sm:h-auto sm:py-2 sm:px-2.5 text-xs'
                : 'py-2 px-2.5 text-xs'
            } ${
              isCompared
                ? 'bg-[#FFF1F1] border-[#DC0A0A] text-[#DC0A0A]'
                : 'bg-white border-[#DCE0E8] text-zinc-700 hover:border-[#DC0A0A] hover:text-[#DC0A0A]'
            }`}
          >
            {isCompared ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            <span className={compactMobile ? 'hidden sm:inline' : ''}>
              {isCompared ? 'Đã chọn' : 'So sánh'}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
};
