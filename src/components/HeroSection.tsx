import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import type { AppView } from '../types/store';
import {
  calculateDiscountPercent,
  calculateSavingsAmount,
  formatVnd,
} from '../utils/storeLogic';
import { ProductVisual } from './BrandVisuals';
import heroBackdropUrl from '../assets/images/hulatech_hero_backdrop_1797496547856.jpg';

interface HeroSectionProps {
  onNavigate: (view: AppView) => void;
  onAddToCart: (productId: string) => void;
  onOpenQuote: (defaultProduct?: string) => void;
}

const SPOTLIGHT_IDS = [
  'cap-mang-cat6-commscope-1427254-6',
  'switch-poe-24-port-cisco',
  'tu-rack-10u-d500-maxtel',
];

const PROOF_METRICS = [
  { value: '12.400+', label: 'Công trình & dự án bàn giao toàn quốc' },
  { value: '100%', label: 'Thiết bị chính hãng cấp CO/CQ & hóa đơn VAT' },
  { value: '2 giờ', label: 'Giao hỏa tốc từ tổng kho Hà Nội' },
  { value: 'Đến 8%', label: 'Chiết khấu tự động theo số lượng & combo BOM' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onAddToCart,
  onOpenQuote,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);

  const spotlightProducts = SPOTLIGHT_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );
  const currentProduct = spotlightProducts[activeIdx] || PRODUCTS[0];
  const discountPct = calculateDiscountPercent(currentProduct.price, currentProduct.originalPrice);
  const savingsVnd = calculateSavingsAmount(currentProduct.price, currentProduct.originalPrice);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % spotlightProducts.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [spotlightProducts.length]);

  return (
    <section
      aria-label="Hạ tầng mạng Hulatech Thịnh Phát"
      className="relative bg-[#090B0E] border-b border-zinc-800 overflow-hidden"
    >
      {/* Bespoke Photorealistic Enterprise Data Center & Crimson Fiber Backdrop */}
      <div className="pointer-events-none absolute inset-0 select-none" aria-hidden="true">
        <img
          src={heroBackdropUrl}
          alt=""
          className="w-full h-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07090C]/92 via-[#090B0E]/74 to-[#090B0E]/38" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080A0D]/55 via-transparent to-[#07090C]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_86%_16%,rgba(220,10,10,0.22),transparent_70%)]" />
        <div className="absolute inset-0 hlt-tech-grid opacity-45" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-6 pt-8 pb-7 md:pt-10 md:pb-9 lg:pt-12 lg:pb-11">
        {/* Main Asymmetric Architectural Split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-6 lg:gap-10 items-stretch">
          {/* Left 6/7 Columns: Crisp Editorial Value Proposition */}
          <div className="md:col-span-6 lg:col-span-7 flex flex-col justify-center gap-6">
            <div className="space-y-4 lg:space-y-5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-zinc-300">
                <span className="font-extrabold text-[#FF4242] tracking-wide uppercase">
                  Hulatech Thịnh Phát
                </span>
                <span aria-hidden="true" className="text-zinc-500">·</span>
                <span>Phân phối CommScope, Cisco, Maxtel, Huawei</span>
                <span aria-hidden="true" className="text-zinc-500">·</span>
                <span>Tổng kho Hà Nội</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl md:text-[34px] lg:text-[48px] font-extrabold leading-[1.08] tracking-tight text-white text-balance max-w-2xl drop-shadow-xs">
                Hạ tầng mạng chuẩn công trình.{' '}
                <span className="text-[#FF3B3B]">Báo giá 15 phút</span>, giao kho 2 giờ.
              </h1>

              <p className="text-[15px] md:text-sm lg:text-base text-zinc-200/90 leading-relaxed max-w-xl">
                Giải pháp vật tư mạng LAN, tủ Rack, Switch PoE+ và thiết bị quang đồng bộ cho nhà
                thầu ELV và doanh nghiệp. Giá kho minh bạch, chiết khấu tự động đến 8%, đầy đủ CO/CQ
                và hóa đơn VAT trong ngày.
              </p>

              {/* Single Dominant Signal Red Primary CTA + Executive Glass Secondary Trigger */}
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'catalog', title: 'Kho thiết bị Hulatech' })}
                  className="px-6 py-3.5 rounded-xl hlt-brand-gradient text-white text-sm font-bold inline-flex items-center gap-2 transition-all shadow-lg shadow-red-600/30 whitespace-nowrap cursor-pointer"
                >
                  <span>Khám phá kho thiết bị</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenQuote()}
                  className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/25 hover:border-[#FF4242] text-white text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Calculator className="w-4 h-4 text-[#FF4242]" />
                  <span>Nhận báo giá dự án</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right 6/5 Columns: Elevated Crisp White Hardware Stage Floating Over Dark Infrastructure */}
          <div className="md:col-span-6 lg:col-span-5 md:self-start lg:self-stretch flex flex-col bg-white border border-white/15 rounded-2xl overflow-hidden shadow-2xl">
            {/* High-Contrast Jet Obsidian Hardware Spotlight Header */}
            <div className="px-4 py-3 bg-[#12141A] border-b border-zinc-800 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#DC0A0A]" aria-hidden="true" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-white">
                  Thiết bị tiêu biểu
                </span>
              </div>
              <span className="text-[11px] font-mono-tech font-semibold text-zinc-400 tabular-nums">
                {String(activeIdx + 1).padStart(2, '0')} / {String(spotlightProducts.length).padStart(2, '0')}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              {/* Hardware Studio Stage */}
              <div className="relative bg-[#F5F6F8] rounded-xl p-4 h-[215px] flex items-center justify-center overflow-hidden border border-[#E6E9F0]">
                {discountPct && (
                  <span className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-md hlt-brand-gradient text-white text-[11px] font-bold tabular-nums shadow-xs">
                    -{discountPct}%
                  </span>
                )}
                <span className="absolute top-3 right-3 z-10 text-[11px] font-mono-tech font-semibold text-zinc-500">
                  {currentProduct.sku}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'product', productId: currentProduct.id })}
                  aria-label={`Xem chi tiết ${currentProduct.name}`}
                  className="w-full h-full flex items-center justify-center cursor-pointer"
                >
                  <ProductVisual
                    variant={currentProduct.visual}
                    alt={currentProduct.name}
                    className="max-h-[180px] w-auto object-contain mix-blend-multiply hover:scale-105 transition-transform duration-300"
                  />
                </button>
              </div>

              {/* Product Details & Direct Conversion Controls */}
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-500">
                    <span className="font-bold text-[#0B0C0E]">
                      {currentProduct.brand} · Sẵn kho Hà Nội
                    </span>
                    <span className="text-emerald-700 font-semibold inline-flex items-center gap-1 whitespace-nowrap">
                      <Truck className="w-3 h-3" /> Giao 2h
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'product', productId: currentProduct.id })}
                    className="mt-1 text-left text-base font-bold text-[#0B0C0E] hover:text-[#DC0A0A] line-clamp-2 leading-snug transition-colors cursor-pointer"
                  >
                    {currentProduct.name}
                  </button>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-display text-xl lg:text-2xl font-extrabold text-[#DC0A0A] tabular-nums whitespace-nowrap">
                      {formatVnd(currentProduct.price)}
                    </span>
                    {currentProduct.originalPrice && (
                      <span className="text-xs text-zinc-400 line-through tabular-nums whitespace-nowrap">
                        {formatVnd(currentProduct.originalPrice)}
                      </span>
                    )}
                  </div>
                  {savingsVnd > 0 && (
                    <span className="text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      Tiết kiệm {formatVnd(savingsVnd)}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onAddToCart(currentProduct.id)}
                    className="py-2.5 px-3 rounded-xl bg-[#0B0C0E] hover:bg-[#DC0A0A] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Thêm vào giỏ</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'product', productId: currentProduct.id })}
                    className="py-2.5 px-3 rounded-xl bg-[#F5F6F8] hover:bg-[#FFF1F1] hover:text-[#DC0A0A] text-[#0B0C0E] text-xs font-bold transition-colors cursor-pointer"
                  >
                    Xem thông số →
                  </button>
                </div>

                {/* Subtle Progress Dots */}
                <div className="flex items-center justify-between pt-2.5 border-t border-[#ECEEF2]">
                  <span className="text-[11px] text-zinc-500 tabular-nums">
                    Đã bàn giao {currentProduct.soldCount.toLocaleString('vi-VN')}+ đơn vị
                  </span>
                  <div className="flex items-center gap-1.5">
                    {spotlightProducts.map((sp, i) => (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => setActiveIdx(i)}
                        aria-label={`Xem sản phẩm nổi bật ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          i === activeIdx
                            ? 'w-6 bg-[#DC0A0A]'
                            : 'w-2 bg-zinc-300 hover:bg-zinc-400'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Translucent Obsidian Glass & Signal Red Brand Proof Strip */}
        <div className="mt-7 lg:mt-9 bg-[#0B0D11]/82 backdrop-blur-md text-white rounded-2xl border-t-[3px] border-t-[#DC0A0A] border-x border-b border-white/14 px-5 py-5 sm:px-7 sm:py-6 shadow-xl grid grid-cols-2 md:grid-cols-4 gap-5 lg:gap-8">
          {PROOF_METRICS.map((m) => (
            <div key={m.label} className="space-y-1">
              <div className="font-display text-xl sm:text-2xl font-extrabold text-white tabular-nums flex items-center gap-2">
                <span className="w-1.5 h-5 rounded-full bg-[#DC0A0A] shrink-0" aria-hidden="true" />
                <span>{m.value}</span>
              </div>
              <div className="text-xs text-zinc-300 leading-snug pl-3.5">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
