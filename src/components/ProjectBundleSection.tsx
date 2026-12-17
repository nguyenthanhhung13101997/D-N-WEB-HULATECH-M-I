import React, { useMemo, useState } from 'react';
import {
  Cable,
  Calculator,
  Check,
  CheckCircle2,
  FileText,
  Layers,
  Minus,
  Plus,
  Server,
  ShoppingBag,
  Truck,
  Zap,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { PROJECT_BUNDLES } from '../data/croData';
import type { CartItem } from '../types/store';
import { calculateNetworkSizing } from '../utils/networkCalculator';
import { calculateBundlePricing, formatVnd } from '../utils/storeLogic';
import { ProductVisual } from './BrandVisuals';

interface ProjectBundleSectionProps {
  studioMode?: 'bom' | 'calculator';
  onStudioModeChange?: (mode: 'bom' | 'calculator') => void;
  onAddBundleToCart: (items: CartItem[], bundleName: string) => void;
  onRequestBundleQuote: (summary: string) => void;
  onSelectProduct: (productId: string) => void;
}

export const ProjectBundleSection: React.FC<ProjectBundleSectionProps> = ({
  studioMode: controlledMode,
  onStudioModeChange,
  onAddBundleToCart,
  onRequestBundleQuote,
  onSelectProduct,
}) => {
  const [internalMode, setInternalMode] = useState<'bom' | 'calculator'>('bom');
  const activeMode = controlledMode ?? internalMode;
  const setActiveMode = (mode: 'bom' | 'calculator') => {
    setInternalMode(mode);
    onStudioModeChange?.(mode);
  };

  // Mode 1: Curated BOM Bundles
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

  // Mode 2: Interactive Cable & PoE Calculator
  const [lanNodes, setLanNodes] = useState(24);
  const [poeDevices, setPoeDevices] = useState(8);
  const [avgCableMeters, setAvgCableMeters] = useState(35);
  const [cableGrade, setCableGrade] = useState<'cat6-commscope' | 'cat6-norden'>('cat6-commscope');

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

  const calcResult = useMemo(
    () =>
      calculateNetworkSizing({
        lanNodes,
        poeDevices,
        avgCableMeters,
        cableGrade,
      }),
    [lanNodes, poeDevices, avgCableMeters, cableGrade]
  );

  const calcPricing = useMemo(
    () => calculateBundlePricing(calcResult.items, productMap, 6),
    [calcResult.items, productMap]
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

  const buildQuoteSummary = (items: CartItem[], prefix: string) => {
    const lines = items.map((it) => {
      const p = productMap.get(it.productId);
      return p ? `${it.quantity}× ${p.name} (${p.sku})` : '';
    });
    return `${prefix}: ${lines.filter(Boolean).join('; ')}`;
  };

  return (
    <section
      id="bom-configurator"
      aria-label="Hulatech Solutions Studio — Dự toán công trình & Tính cáp PoE"
      className="max-w-[1280px] mx-auto px-4 lg:px-6 py-10 lg:py-12 scroll-mt-20"
    >
      <div className="bg-[#111318] text-white rounded-2xl border border-zinc-800 overflow-hidden shadow-xl">
        {/* Top Studio Bar: Mode Switcher (BOM Configurator vs Cable & PoE Calculator) */}
        <div className="px-5 py-6 lg:px-8 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-red-400 mb-1.5 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>Hulatech Engineering Studio</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight text-balance">
              {activeMode === 'bom'
                ? 'Dự toán gói vật tư công trình — Giảm thêm đến 8%'
                : 'Tính nhanh số thùng cáp, Switch PoE+ & cỡ Tủ Rack'}
            </h2>
            <p className="text-sm text-zinc-400 mt-1.5">
              {activeMode === 'bom'
                ? 'Tùy chỉnh số lượng từng thiết bị theo quy mô công trình. Hệ thống tự động áp dụng chiết khấu combo và miễn phí giao hàng.'
                : 'Nhập số nút mạng LAN, số Camera/Wi-Fi PoE và khoảng cách kéo dây — công cụ tự tính định mức chuẩn kỹ thuật có dự phòng 15%.'}
            </p>
          </div>

          {/* Primary Studio Mode Toggle */}
          <div
            role="tablist"
            aria-label="Chế độ công cụ kỹ thuật Hulatech"
            className="grid grid-cols-2 w-full sm:w-auto sm:inline-flex items-center gap-1.5 p-1 bg-white/6 rounded-xl border border-white/10 self-stretch sm:self-start lg:self-end shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'bom'}
              onClick={() => setActiveMode('bom')}
              className={`px-2.5 sm:px-4 py-2 rounded-lg text-[11.5px] sm:text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeMode === 'bom'
                  ? 'bg-[#DC0A0A] text-white shadow-xs'
                  : 'text-zinc-300 hover:text-white hover:bg-white/8'
              }`}
            >
              <Layers className="w-3.5 h-3.5 shrink-0" />
              <span>Combo dự án (-8%)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'calculator'}
              onClick={() => setActiveMode('calculator')}
              className={`px-2.5 sm:px-4 py-2 rounded-lg text-[11.5px] sm:text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeMode === 'calculator'
                  ? 'bg-[#DC0A0A] text-white shadow-xs'
                  : 'text-zinc-300 hover:text-white hover:bg-white/8'
              }`}
            >
              <Calculator className="w-3.5 h-3.5 shrink-0" />
              <span>
                Tính cáp &amp; PoE<span className="hidden sm:inline"> tự động</span>
              </span>
            </button>
          </div>
        </div>

        {activeMode === 'bom' ? (
          <>
            {/* Scenario Sub-tabs */}
            <div className="px-5 py-3.5 lg:px-8 bg-white/[0.03] border-b border-white/8 flex items-center gap-2 overflow-x-auto no-scrollbar">
              {PROJECT_BUNDLES.map((bundle) => {
                const isActive = bundle.id === activeBundle.id;
                return (
                  <button
                    key={bundle.id}
                    type="button"
                    onClick={() => setActiveBundleId(bundle.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#111318]'
                        : 'text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    {bundle.name}
                  </button>
                );
              })}
            </div>

            {/* Body: 8-Col Interactive Hardware BOM + 4-Col Savings Summary */}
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
                              ? 'bg-[#DC0A0A] border-[#DC0A0A] text-white'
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
              <div className="lg:col-span-4 bg-[#181C24] border-t lg:border-t-0 lg:border-l border-white/10 p-6 lg:p-7 flex flex-col justify-between gap-6">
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
                      <span className="font-display text-2xl font-extrabold text-[#F87171] tabular-nums whitespace-nowrap">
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
                    className="w-full py-3.5 px-4 rounded-xl bg-[#DC0A0A] hover:bg-[#A30006] disabled:bg-zinc-700 disabled:cursor-not-allowed text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Thêm trọn bộ vào giỏ hàng</span>
                  </button>

                  <button
                    type="button"
                    disabled={selectedItems.length === 0}
                    onClick={() =>
                      onRequestBundleQuote(
                        buildQuoteSummary(selectedItems, `Combo ${activeBundle.name}`)
                      )
                    }
                    className="w-full py-3 px-4 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-red-400" />
                    <span>Nhận báo giá PDF &amp; CO/CQ cho gói này</span>
                  </button>

                  <div className="pt-1 flex items-center justify-center gap-1.5 text-[11px] text-zinc-400">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Áp dụng thêm chiết khấu số lượng khi thanh toán</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          /* MODE 2: Interactive Cable & PoE Switch Sizing Calculator */
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 7 Columns: Engineering Input Controls */}
            <div className="lg:col-span-7 p-5 lg:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* LAN Nodes */}
                <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="calc-lan-nodes" className="text-xs font-bold text-zinc-200">
                      Số nút mạng LAN (PC / IP Phone)
                    </label>
                    <span className="font-mono-tech text-base font-extrabold text-white tabular-nums">
                      {lanNodes} nút
                    </span>
                  </div>
                  <input
                    id="calc-lan-nodes"
                    type="range"
                    min={4}
                    max={120}
                    step={2}
                    value={lanNodes}
                    onChange={(e) => setLanNodes(Number(e.target.value))}
                    className="w-full accent-[#DC0A0A] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-zinc-400 tabular-nums">
                    <span>4 nút</span>
                    <span>60 nút</span>
                    <span>120 nút</span>
                  </div>
                </div>

                {/* PoE Devices */}
                <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="calc-poe-devices" className="text-xs font-bold text-zinc-200">
                      Camera IP &amp; Wi-Fi PoE+
                    </label>
                    <span className="font-mono-tech text-base font-extrabold text-white tabular-nums">
                      {poeDevices} thiết bị
                    </span>
                  </div>
                  <input
                    id="calc-poe-devices"
                    type="range"
                    min={0}
                    max={48}
                    step={1}
                    value={poeDevices}
                    onChange={(e) => setPoeDevices(Number(e.target.value))}
                    className="w-full accent-[#DC0A0A] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-zinc-400 tabular-nums">
                    <span>0</span>
                    <span>24 thiết bị</span>
                    <span>48 thiết bị</span>
                  </div>
                </div>
              </div>

              {/* Average Cable Distance */}
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="calc-cable-len" className="text-xs font-bold text-zinc-200">
                    Chiều dài trung bình mỗi tuyến dây kéo từ Tủ Rack
                  </label>
                  <span className="font-mono-tech text-base font-extrabold text-white tabular-nums">
                    {avgCableMeters} mét
                  </span>
                </div>
                <input
                  id="calc-cable-len"
                  type="range"
                  min={15}
                  max={85}
                  step={5}
                  value={avgCableMeters}
                  onChange={(e) => setAvgCableMeters(Number(e.target.value))}
                  className="w-full accent-[#DC0A0A] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-zinc-400 tabular-nums">
                  <span>15m (Văn phòng nhỏ)</span>
                  <span>45m (Tầng văn phòng)</span>
                  <span>85m (Nhà xưởng)</span>
                </div>
              </div>

              {/* Cable Grade Selection */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-zinc-200">Chọn chuẩn cáp đồng nguyên chất</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setCableGrade('cat6-commscope')}
                    className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      cableGrade === 'cat6-commscope'
                        ? 'bg-[#DC0A0A]/15 border-[#DC0A0A] text-white'
                        : 'bg-white/[0.03] border-white/10 text-zinc-300 hover:border-white/25'
                    }`}
                  >
                    <div className="text-xs font-bold">CommScope Cat6 UTP (PN: 1427254-6)</div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">
                      Chuẩn Mỹ · Fluke Pass · Dự án cao cấp
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCableGrade('cat6-norden')}
                    className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      cableGrade === 'cat6-norden'
                        ? 'bg-[#DC0A0A]/15 border-[#DC0A0A] text-white'
                        : 'bg-white/[0.03] border-white/10 text-zinc-300 hover:border-white/25'
                    }`}
                  >
                    <div className="text-xs font-bold">Norden Cat6 23AWG (Lõi đồng nguyên chất)</div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">
                      Chuẩn Anh Quốc · Tối ưu chi phí PoE &amp; CCTV
                    </div>
                  </button>
                </div>
              </div>

              {/* Calculated Technical Breakdown Tiles */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                    <Cable className="w-3.5 h-3.5 text-red-400" />
                    <span>Tổng cáp (+15% dự phòng)</span>
                  </div>
                  <div className="font-display text-xl font-extrabold text-white mt-1 tabular-nums">
                    {calcResult.cableBoxes305m} thùng
                  </div>
                  <div className="text-[11px] text-zinc-400 tabular-nums">
                    ≈ {calcResult.totalCableMeters.toLocaleString('vi-VN')} mét (305m/thùng)
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    <span>Switch PoE+ 24 cổng</span>
                  </div>
                  <div className="font-display text-xl font-extrabold text-white mt-1 tabular-nums">
                    {calcResult.recommendedSwitchCount} bộ
                  </div>
                  <div className="text-[11px] text-zinc-400 tabular-nums">
                    {calcResult.totalPortsNeeded} cổng cần · ~{calcResult.estimatedPoeWatts}W PoE
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                    <Server className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Tủ Rack khuyến nghị</span>
                  </div>
                  <div className="font-display text-base font-extrabold text-white mt-1 leading-snug">
                    {calcResult.recommendedRackLabel}
                  </div>
                  <div className="text-[11px] text-zinc-400">Kèm Patch Panel &amp; PDU</div>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Recommended Equipment BOM & 1-Click Conversion */}
            <div className="lg:col-span-5 bg-[#181C24] border-t lg:border-t-0 lg:border-l border-white/10 p-6 lg:p-7 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div>
                  <div className="text-xs font-semibold text-red-400">Danh mục đề xuất tự động</div>
                  <div className="text-base font-bold text-white mt-0.5">
                    Hệ thống {lanNodes} LAN + {poeDevices} PoE ({avgCableMeters}m/tuyến)
                  </div>
                </div>

                <div className="divide-y divide-white/8 text-xs">
                  {calcResult.items.map((it) => {
                    const p = productMap.get(it.productId);
                    if (!p) return null;
                    return (
                      <div key={it.productId} className="py-2.5 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(p.id)}
                            className="text-left font-semibold text-white hover:text-red-300 line-clamp-1 cursor-pointer"
                          >
                            {it.quantity}× {p.name}
                          </button>
                          <div className="text-[11px] text-zinc-400 font-mono-tech">{p.sku}</div>
                        </div>
                        <div className="font-mono-tech font-bold text-white tabular-nums shrink-0">
                          {p.price !== null ? formatVnd(p.price * it.quantity) : 'Liên hệ'}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-white/10 space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-emerald-400 text-xs font-semibold">
                    <span>Chiết khấu đồng bộ công trình (-6%)</span>
                    <span className="font-mono-tech tabular-nums">
                      -{formatVnd(calcPricing.bundleDiscountAmount)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-bold text-white">Tổng dự toán tham khảo</span>
                    <span className="font-display text-2xl font-extrabold text-[#F87171] tabular-nums whitespace-nowrap">
                      {formatVnd(calcPricing.finalTotal)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onAddBundleToCart(
                      calcResult.items,
                      `Cấu hình ${lanNodes} LAN + ${poeDevices} PoE`
                    )
                  }
                  className="w-full py-3.5 px-4 rounded-xl bg-[#DC0A0A] hover:bg-[#A30006] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Thêm cấu hình đề xuất vào giỏ</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onRequestBundleQuote(
                      buildQuoteSummary(
                        calcResult.items,
                        `Dự toán tự động (${lanNodes} LAN, ${poeDevices} PoE, ${avgCableMeters}m)`
                      )
                    )
                  }
                  className="w-full py-3 px-4 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-red-400" />
                  <span>Gửi cấu hình này nhận báo giá 15 phút</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
