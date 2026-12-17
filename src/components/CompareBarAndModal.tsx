import React from 'react';
import { ArrowLeftRight, ShoppingCart, Star, Trash2, X } from 'lucide-react';
import type { Product } from '../types/store';
import { formatVnd } from '../utils/storeLogic';
import { ProductVisual } from './BrandVisuals';

interface CompareBarAndModalProps {
  compareProducts: Product[];
  isOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
  onRemoveProduct: (productId: string) => void;
  onClearAll: () => void;
  onSelectProduct: (productId: string) => void;
  onAddToCart: (productId: string) => void;
}

export const CompareBarAndModal: React.FC<CompareBarAndModalProps> = ({
  compareProducts,
  isOpen,
  onOpenModal,
  onCloseModal,
  onRemoveProduct,
  onClearAll,
  onSelectProduct,
  onAddToCart,
}) => {
  if (compareProducts.length === 0) return null;

  return (
    <>
      {/* Sticky Bottom Compare Bar (Docks above MobileBottomNav on mobile) */}
      <div
        data-testid="compare-bar"
        className="fixed bottom-14 md:bottom-0 left-0 right-0 z-30 bg-white border-t-2 border-[#DC0A0A] shadow-2xl"
      >
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-0.5">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#DC0A0A] shrink-0">
              <ArrowLeftRight className="w-4 h-4" />
              <span>So sánh ({compareProducts.length}/4)</span>
            </div>

            {compareProducts.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-md border border-slate-200 bg-slate-50 shrink-0 max-w-[200px]"
              >
                <div className="w-8 h-7 bg-white rounded overflow-hidden shrink-0">
                  <ProductVisual variant={p.visual} alt={p.name} />
                </div>
                <span className="text-xs font-medium text-slate-800 truncate">{p.name}</span>
                <button
                  type="button"
                  onClick={() => onRemoveProduct(p.id)}
                  aria-label={`Bỏ ${p.name} khỏi so sánh`}
                  className="text-slate-400 hover:text-[#DC0A0A] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenModal}
              disabled={compareProducts.length < 2}
              className="px-4 py-2 rounded-md bg-[#DC0A0A] hover:bg-[#8F0007] disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs font-bold whitespace-nowrap transition-colors cursor-pointer"
            >
              So sánh ngay ({compareProducts.length})
            </button>
            <button
              type="button"
              onClick={onClearAll}
              className="px-3 py-2 rounded-md border border-slate-300 hover:border-[#DC0A0A] hover:text-[#DC0A0A] text-slate-600 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Xóa tất cả</span>
            </button>
          </div>
        </div>
      </div>

      {/* Side-by-Side Technical Comparison Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="So sánh thông số kỹ thuật sản phẩm"
        >
          <div className="bg-white rounded-xl max-w-5xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-6 py-4 bg-[#DC0A0A] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ArrowLeftRight className="w-5 h-5" />
                <h2 className="text-base font-extrabold">
                  So sánh thông số kỹ thuật ({compareProducts.length} sản phẩm)
                </h2>
              </div>
              <button
                type="button"
                onClick={onCloseModal}
                aria-label="Đóng bảng so sánh"
                className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-auto p-5">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-3 text-xs font-bold text-slate-500 uppercase w-40 align-top">
                      Tiêu chí
                    </th>
                    {compareProducts.map((p) => (
                      <th key={p.id} className="p-3 text-left align-top w-56">
                        <div className="relative bg-slate-50 border border-slate-200 rounded-lg p-3">
                          <button
                            type="button"
                            onClick={() => onRemoveProduct(p.id)}
                            aria-label={`Xóa ${p.name}`}
                            className="absolute top-2 right-2 text-slate-400 hover:text-[#DC0A0A] cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                          <div className="h-28 mb-2.5 bg-white rounded p-2">
                            <ProductVisual variant={p.visual} alt={p.name} />
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              onCloseModal();
                              onSelectProduct(p.id);
                            }}
                            className="text-xs font-bold text-slate-900 hover:text-[#DC0A0A] line-clamp-2 text-left cursor-pointer"
                          >
                            {p.name}
                          </button>
                          <div className="mt-2 text-sm font-extrabold text-[#DC0A0A] tabular-nums">
                            {formatVnd(p.price)}
                          </div>
                          <button
                            type="button"
                            onClick={() => onAddToCart(p.id)}
                            className="mt-2.5 w-full py-1.5 rounded bg-[#DC0A0A] hover:bg-[#8F0007] text-white text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                            <span>Thêm vào giỏ</span>
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  <tr>
                    <td className="py-3 px-3 font-bold text-slate-700 bg-slate-50">Mã sản phẩm</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 px-3 font-mono-tech font-semibold text-slate-900">
                        {p.sku}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-slate-700 bg-slate-50">Thương hiệu</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 px-3 font-semibold text-slate-800">
                        {p.brand} ({p.origin})
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-slate-700 bg-slate-50">Đánh giá &amp; Đã bán</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 px-3 tabular-nums">
                        <span className="inline-flex items-center gap-1 font-bold text-slate-800">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          {p.rating.toFixed(1)}
                        </span>{' '}
                        · Đã bán {p.soldCount.toLocaleString('vi-VN')}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-slate-700 bg-slate-50">Giao hàng</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 px-3 font-semibold text-[#DC0A0A]">
                        {p.shippingLabel}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-slate-700 bg-slate-50 align-top">
                      Thông số chính
                    </td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 px-3 align-top">
                        <ul className="space-y-1 text-slate-700">
                          {p.highlights.slice(0, 5).map((h) => (
                            <li key={h.label}>
                              <strong className="text-slate-900">{h.label}:</strong> {h.value}
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
