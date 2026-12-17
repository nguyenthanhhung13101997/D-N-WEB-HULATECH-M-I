import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  FileText,
  Layers,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { PROJECT_BUNDLES } from '../data/croData';
import type { CartItem } from '../types/store';
import { calculateBundlePricing, formatVnd } from '../utils/storeLogic';
import { ProductVisual } from './BrandVisuals';

interface ProjectBundleSectionProps {
  onAddBundleToCart: (items: CartItem[], bundleName: string) => void;
  onRequestBundleQuote: (summary: string) => void;
  onSelectProduct: (productId: string) => void;
}

export const ProjectBundleSection: React.FC<ProjectBundleSectionProps> = ({
  onAddBundleToCart,
  onRequestBundleQuote,
  onSelectProduct,
}) => {
  const [activeBundleId, setActiveBundleId] = useState(PROJECT_BUNDLES[0].id);
  const [customState, setCustomState] = useState<
    Record<string, Record<string, { selected: boolean; qty: number }>>
  >(() => {
    const initial: Record<string, Record<string, { selected: boolean; qty: number }>> = {};
    for (const bundle of PROJECT_BUNDLES) {
      initial[bundle.id] = {};
      for (const item of bundle.items) {
        initial[bundle.id][item.productId] = { selected: true, qty: item.defaultQty };
      }
    }
    return initial;
  });

  const productMap = useMemo(() => new Map(PRODUCTS.map((p) => [p.id, p])), []);
  const activeBundle = PROJECT_BUNDLES.find((b) => b.id === activeBundleId) || PROJECT_BUNDLES[0];
  const bundleConfig = customState[activeBundle.id] || {};

  const selectedItems = useMemo(
    () =>
      activeBundle.items
        .map((it) => {
          const cfg = bundleConfig[it.productId] || { selected: true, qty: it.defaultQty };
          return cfg.selected ? { productId: it.productId, quantity: cfg.qty } : null;
        })
        .filter((x): x is CartItem => Boolean(x && x.quantity > 0)),
    [activeBundle, bundleConfig]
  );

  const pricing = useMemo(
    () => calculateBundlePricing(selectedItems, productMap, activeBundle.bundleDiscountPct),
    [selectedItems, productMap, activeBundle.bundleDiscountPct]
  );

  const toggleItem = (productId: string) => {
    setCustomState((prev) => {
      const current = prev[activeBundle.id]?.[productId] || { selected: true, qty: 1 };
      return {
        ...prev,
        [activeBundle.id]: {
          ...prev[activeBundle.id],
          [productId]: { ...current, selected: !current.selected },
        },
      };
    });
  };

  const adjustQty = (productId: string, delta: number) => {
    setCustomState((prev) => {
      const current = prev[activeBundle.id]?.[productId] || { selected: true, qty: 1 };
      const nextQty = Math.max(1, current.qty + delta);
      return {
        ...prev,
        [activeBundle.id]: {
          ...prev[activeBundle.id],
          [productId]: { selected: true, qty: nextQty },
        },
      };
    });
  };

  const buildQuoteSummary = () => {
    const lines = selectedItems.map((it) => {
      const p = productMap.get(it.productId);
      return p ? `${it.quantity}× ${p.name} (${p.sku})` : '';
    });
    return `Combo ${activeBundle.name}: ${lines.filter(Boolean).join('; ')}`;
  };

  return (
    <section
      id="bom-configurator"
      aria-label="Dự toán gói thiết bị công trình"
      className="max-w-[1280px] mx-auto px-4 lg:px-6 py-12"
    >
      <div className="bg-[#0B0F17] text-white rounded-2xl border border-zinc-800 overflow-hidden shadow-xl">
        {/* Top Header + Scenario Tabs */}
        <div className="px-6 py-6 lg:px-8 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-red-400 mb-1.5 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>Công cụ dự toán BOM trọn gói</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight text-balance">
              Chọn sẵn cấu hình dự án — Tiết kiệm thêm đến 8%
            </h2>
            <p className="text-sm text-zinc-400 mt-1.5">
              Tùy chỉnh số lượng từng thiết bị theo quy mô công trình. Hệ thống tự động áp dụng chiết
              khấu combo và miễn phí giao hàng toàn quốc.
            </p>
          </div>

          {/* Scenario Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Chọn kịch bản hạ tầng"
            className="flex items-center overflow-x-auto no-scrollbar sm:flex-wrap gap-1.5 p-1 bg-white/6 rounded-xl border border-white/10 shrink-0 max-w-full"
          >
            {PROJECT_BUNDLES.map((bundle) => {
              const isActive = bundle.id === activeBundle.id;
              return (
                <button
                  key={bundle.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveBundleId(bundle.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#D7150E] text-white shadow-xs'
                      : 'text-zinc-300 hover:text-white hover:bg-white/8'
                  }`}
                >
                  {bundle.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Body: 7-Col Interactive Hardware BOM + 5-Col Sticky Savings Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 p-5 lg:p-7 divide-y divide-white/8">
            <div className="pb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
              <span>{activeBundle.audience}</span>
              <span className="text-emerald-400 font-semibold">{activeBundle.deliveryNote}</span>
            </div>

            {activeBundle.items.map((item) => {
              const prod = productMap.get(item.productId);
              if (!prod) return null;
              const cfg = bundleConfig[item.productId] || { selected: true, qty: item.defaultQty };
              return (
                <div
                  key={item.productId}
                  className={`py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-opacity ${
                    cfg.selected ? 'opacity-100' : 'opacity-45'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => toggleItem(item.productId)}
                      aria-label={`${cfg.selected ? 'Bỏ chọn' : 'Chọn'} ${prod.name}`}
                      className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 transition-colors cursor-pointer ${
                        cfg.selected
                          ? 'bg-[#D7150E] border-[#D7150E] text-white'
                          : 'border-zinc-600 bg-transparent'
                      }`}
                    >
                      {cfg.selected && <Check className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(prod.id)}
                      className="w-14 h-12 rounded-lg bg-white p-1 shrink-0 overflow-hidden cursor-pointer"
                    >
                      <ProductVisual variant={prod.visual} alt={prod.name} />
                    </button>

                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(prod.id)}
                        className="text-left text-sm font-semibold text-white hover:text-red-300 line-clamp-1 cursor-pointer"
                      >
                        {prod.name}
                      </button>
                      <div className="text-xs text-zinc-400 mt-0.5 line-clamp-1">
                        {item.roleNote} · <span className="font-mono-tech">{prod.sku}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 pl-8 sm:pl-0 shrink-0">
                    <div className="flex items-center border border-white/15 rounded-lg bg-white/5">
                      <button
                        type="button"
                        onClick={() => adjustQty(item.productId, -1)}
                        aria-label={`Giảm số lượng ${prod.name}`}
                        className="w-7 h-7 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold tabular-nums text-white">
                        {cfg.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustQty(item.productId, 1)}
                        aria-label={`Tăng số lượng ${prod.name}`}
                        className="w-7 h-7 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="w-28 text-right font-mono-tech text-sm font-bold text-white tabular-nums">
                      {prod.price !== null ? formatVnd(prod.price * cfg.qty) : 'Liên hệ'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Summary Conversion Panel */}
          <div className="lg:col-span-4 bg-[#131926] border-t lg:border-t-0 lg:border-l border-white/10 p-6 lg:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div>
                <div className="text-xs font-semibold text-zinc-400">Tổng dự toán gói</div>
                <div className="text-base font-bold text-white mt-0.5">{activeBundle.name}</div>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{activeBundle.summary}</p>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-white/10 text-sm">
                <div className="flex items-center justify-between text-zinc-300">
                  <span>Tổng số lượng thiết bị</span>
                  <span className="font-mono-tech font-semibold text-white tabular-nums">
                    {pricing.itemCount} sản phẩm
                  </span>
                </div>
                <div className="flex items-center justify-between text-zinc-300">
                  <span>Tổng giá bán lẻ</span>
                  <span className="font-mono-tech text-zinc-400 line-through tabular-nums">
                    {formatVnd(pricing.retailTotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-emerald-400 font-semibold">
                  <span>Ưu đãi trọn bộ (-{activeBundle.bundleDiscountPct}%)</span>
                  <span className="font-mono-tech tabular-nums">
                    -{formatVnd(pricing.bundleDiscountAmount)}
                  </span>
                </div>
                <div className="pt-3 border-t border-white/10 flex items-baseline justify-between">
                  <span className="text-sm font-bold text-white">Giá trọn bộ dự kiến</span>
                  <span className="font-display text-2xl font-extrabold text-[#F87171] tabular-nums">
                    {formatVnd(pricing.finalTotal)}
                  </span>
                </div>
                <div className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Miễn phí giao hàng + Tặng bấm đầu &amp; test Fluke</span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                disabled={selectedItems.length === 0}
                onClick={() => onAddBundleToCart(selectedItems, activeBundle.name)}
                className="w-full py-3.5 px-4 rounded-xl bg-[#D7150E] hover:bg-[#B0100A] disabled:bg-zinc-700 disabled:cursor-not-allowed text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#D7150E]/20 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Thêm trọn bộ vào giỏ hàng</span>
              </button>

              <button
                type="button"
                disabled={selectedItems.length === 0}
                onClick={() => onRequestBundleQuote(buildQuoteSummary())}
                className="w-full py-3 px-4 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-red-400" />
                <span>Nhận báo giá PDF &amp; CO/CQ cho gói này</span>
              </button>

              <div className="pt-2 flex items-center justify-center gap-1.5 text-[11px] text-zinc-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Áp dụng thêm chiết khấu số lượng khi thanh toán</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
