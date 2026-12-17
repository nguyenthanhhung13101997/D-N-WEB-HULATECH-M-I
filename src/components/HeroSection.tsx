import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import type { AppView, QuoteRecord } from '../types/store';
import {
  calculateDiscountPercent,
  calculateSavingsAmount,
  formatVnd,
  validateQuickLeadForm,
} from '../utils/storeLogic';
import { ProductVisual } from './BrandVisuals';

interface HeroSectionProps {
  onNavigate: (view: AppView) => void;
  onAddToCart: (productId: string) => void;
  onScrollToBundle: () => void;
  onQuickLeadSubmit: (record: QuoteRecord) => void;
}

const SPOTLIGHT_IDS = [
  'cap-mang-cat6-commscope-1427254-6',
  'switch-poe-24-port-cisco',
  'tu-rack-10u-d500-maxtel',
];

const PROOF_METRICS = [
  { value: '12.400+', label: 'Dự án bàn giao toàn quốc' },
  { value: '100%', label: 'Chính hãng CO/CQ & VAT' },
  { value: '2 giờ', label: 'Giao hỏa tốc nội thành HN' },
  { value: 'Đến 8%', label: 'Chiết khấu tự động theo SL' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onAddToCart,
  onScrollToBundle,
  onQuickLeadSubmit,
}) => {
  const [heroTab, setHeroTab] = useState<'spotlight' | 'quote'>('spotlight');
  const [activeIdx, setActiveIdx] = useState(0);

  // Inline 15-min B2B Quick Quote state
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadNeed, setLeadNeed] = useState('');
  const [leadErrors, setLeadErrors] = useState<Record<string, string>>({});
  const [leadTicket, setLeadTicket] = useState<string | null>(null);

  const spotlightProducts = SPOTLIGHT_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );
  const currentProduct = spotlightProducts[activeIdx] || PRODUCTS[0];
  const discountPct = calculateDiscountPercent(currentProduct.price, currentProduct.originalPrice);
  const savingsVnd = calculateSavingsAmount(currentProduct.price, currentProduct.originalPrice);

  useEffect(() => {
    if (heroTab !== 'spotlight') return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % spotlightProducts.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [heroTab, spotlightProducts.length]);

  const handleQuickLead = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateQuickLeadForm({ name: leadName, phone: leadPhone, need: leadNeed });
    setLeadErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const code = `BG-${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date();
    onQuickLeadSubmit({
      id: code,
      createdAt: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} · ${String(
        now.getDate()
      ).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`,
      fullName: leadName.trim(),
      company: leadName.trim(),
      phone: leadPhone.trim(),
      email: '',
      productSummary: leadNeed.trim(),
      quantityNote: 'Yêu cầu báo giá nhanh từ trang chủ',
      needCoCq: true,
      notes: '',
    });

    setLeadTicket(code);
    setLeadName('');
    setLeadPhone('');
    setLeadNeed('');
    setLeadErrors({});
  };

  return (
    <section
      aria-label="Hạ tầng mạng Hulatech Thịnh Phát"
      className="relative bg-[#0B0F17] text-white overflow-hidden border-b border-white/10"
    >
      {/* Subtle architectural technical grid + measured crimson depth glow */}
      <div className="absolute inset-0 hlt-tech-grid pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute -top-28 right-1/4 w-[520px] h-[520px] rounded-full bg-[#D7150E]/16 blur-[120px] pointer-events-none"
      />

      <div className="relative max-w-[1280px] mx-auto px-4 lg:px-6 py-8 md:py-10 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-6 lg:gap-10 items-stretch">
          {/* Left 7 Columns: Editorial Architectural Value Proposition */}
          <div className="md:col-span-7 flex flex-col justify-between gap-7 lg:gap-8">
            <div className="space-y-4 lg:space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-400">
                <span className="text-red-400 font-semibold">Hulatech Thịnh Phát</span>
                <span aria-hidden="true">·</span>
                <span>Nhà phân phối CommScope, Cisco, Maxtel, Huawei</span>
                <span aria-hidden="true">·</span>
                <span>Kho sẵn Hà Nội</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl md:text-[34px] lg:text-[46px] font-extrabold leading-[1.1] tracking-tight text-white text-balance max-w-2xl">
                Hạ tầng mạng chuẩn dự án.{' '}
                <span className="text-[#F87171]">Báo giá 15 phút</span>, giao hỏa tốc 2 giờ.
              </h1>

              <p className="text-[15px] md:text-sm lg:text-base text-zinc-300 leading-relaxed max-w-xl">
                Cung cấp trọn gói dây cáp mạng lõi đồng, tủ Rack, Switch PoE+ và thiết bị quang chính
                hãng. Chiết khấu tự động theo số lượng và xuất hóa đơn VAT, chứng từ CO/CQ ngay trong
                ngày.
              </p>

              {/* High-Contrast Dual Conversion CTAs */}
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'catalog', title: 'Top sản phẩm bán chạy' })}
                  className="px-5 lg:px-6 py-3 lg:py-3.5 rounded-xl bg-[#D7150E] hover:bg-[#B0100A] text-white text-sm font-bold inline-flex items-center gap-2 transition-all shadow-lg shadow-[#D7150E]/25 whitespace-nowrap cursor-pointer"
                >
                  <span>Khám phá thiết bị bán chạy</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onScrollToBundle}
                  className="px-4 lg:px-5 py-3 lg:py-3.5 rounded-xl bg-white/8 hover:bg-white/14 border border-white/15 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4 text-red-400" />
                  <span>Tính dự toán Combo (-8%)</span>
                </button>
              </div>
            </div>

            {/* Adjacent Quantitative Proof Strip (4 crisp unboxed columns) */}
            <div className="pt-5 lg:pt-6 border-t border-white/12 grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-5">
              {PROOF_METRICS.map((m) => (
                <div key={m.label}>
                  <div className="font-display text-lg sm:text-xl lg:text-2xl font-extrabold text-white tabular-nums">
                    {m.value}
                  </div>
                  <div className="text-[11px] lg:text-xs text-zinc-400 mt-0.5 leading-snug">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 Columns: Interactive CRO Module (Product Spotlight + Inline 15-Min Quote Form) */}
          <div className="md:col-span-5 flex flex-col bg-[#131926] border border-white/12 rounded-2xl overflow-hidden shadow-2xl">
            {/* Segmented Mode Switcher */}
            <div className="p-2 bg-[#0E131E] border-b border-white/10 grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setHeroTab('spotlight')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  heroTab === 'spotlight'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Thiết bị bán chạy
              </button>
              <button
                type="button"
                onClick={() => setHeroTab('quote')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                  heroTab === 'quote'
                    ? 'bg-[#D7150E] text-white shadow-xs'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Báo giá nhanh 15p</span>
              </button>
            </div>

            {heroTab === 'spotlight' ? (
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                {/* Product Visual Stage */}
                <div className="relative bg-white rounded-xl p-4 h-[210px] flex items-center justify-center overflow-hidden">
                  {discountPct && (
                    <span className="absolute top-3 left-3 z-10 px-2 py-0.5 rounded bg-[#D7150E] text-white text-[11px] font-bold tabular-nums">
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
                      className="max-h-[175px] w-auto object-contain hover:scale-105 transition-transform duration-300"
                    />
                  </button>
                </div>

                {/* Product Info & Direct Conversion Controls */}
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-zinc-400">
                      <span>{currentProduct.brand} · Sẵn kho Hà Nội</span>
                      <span className="text-emerald-400 font-semibold inline-flex items-center gap-1">
                        <Truck className="w-3 h-3" /> Giao 2h
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate({ type: 'product', productId: currentProduct.id })}
                      className="mt-1 text-left text-base font-bold text-white hover:text-red-300 line-clamp-2 leading-snug transition-colors cursor-pointer"
                    >
                      {currentProduct.name}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className="font-display text-xl lg:text-2xl font-extrabold text-white tabular-nums whitespace-nowrap">
                        {formatVnd(currentProduct.price)}
                      </span>
                      {currentProduct.originalPrice && (
                        <span className="text-xs text-zinc-400 line-through tabular-nums whitespace-nowrap">
                          {formatVnd(currentProduct.originalPrice)}
                        </span>
                      )}
                    </div>
                    {savingsVnd > 0 && (
                      <span className="text-xs font-semibold text-emerald-400 tabular-nums whitespace-nowrap">
                        Tiết kiệm {formatVnd(savingsVnd)}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => onAddToCart(currentProduct.id)}
                      className="py-2.5 px-3 rounded-lg bg-[#D7150E] hover:bg-[#B0100A] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Thêm vào giỏ</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate({ type: 'product', productId: currentProduct.id })}
                      className="py-2.5 px-3 rounded-lg bg-white/10 hover:bg-white/18 text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Xem thông số →
                    </button>
                  </div>

                  {/* Clean Spotlight Switcher Dots */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <span className="text-[11px] text-zinc-400">
                      Đã bán {currentProduct.soldCount.toLocaleString('vi-VN')}+ đơn vị
                    </span>
                    <div className="flex items-center gap-1.5">
                      {spotlightProducts.map((sp, i) => (
                        <button
                          key={sp.id}
                          type="button"
                          onClick={() => setActiveIdx(i)}
                          aria-label={`Xem sản phẩm nổi bật ${i + 1}`}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            i === activeIdx ? 'w-6 bg-[#D7150E]' : 'w-2 bg-white/30 hover:bg-white/60'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-5 flex-1 flex flex-col justify-between">
                {leadTicket ? (
                  <div className="py-8 text-center space-y-3 my-auto">
                    <CheckCircle2 className="w-11 h-11 text-emerald-400 mx-auto" />
                    <h2 className="font-display text-lg font-bold text-white">
                      Đã tiếp nhận yêu cầu #{leadTicket}
                    </h2>
                    <p className="text-xs text-zinc-300 leading-relaxed max-w-xs mx-auto">
                      Kỹ sư kinh doanh Hulatech sẽ gửi bảng báo giá chiết khấu dự án kèm CO/CQ qua
                      Zalo / SĐT của bạn trong vòng 15 phút.
                    </p>
                    <button
                      type="button"
                      onClick={() => setLeadTicket(null)}
                      className="mt-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer"
                    >
                      Gửi yêu cầu báo giá khác
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleQuickLead} noValidate className="space-y-3.5">
                    <div>
                      <h2 className="font-display text-base font-bold text-white">
                        Nhận bảng báo giá dự án trong 15 phút
                      </h2>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        Áp dụng chiết khấu đại lý &amp; nhà thầu ELV, kèm mẫu CO/CQ.
                      </p>
                    </div>

                    <div>
                      <label htmlFor="hero-lead-name" className="block text-xs font-medium text-zinc-300 mb-1">
                        Họ tên / Tên công ty *
                      </label>
                      <input
                        id="hero-lead-name"
                        type="text"
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        placeholder="VD: Anh Hùng — Công ty Cơ Điện An Phát"
                        className="w-full px-3 py-2.5 rounded-lg bg-[#0B0F17] border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D7150E]"
                      />
                      {leadErrors.name && (
                        <p className="text-[11px] text-red-400 mt-1">{leadErrors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="hero-lead-phone" className="block text-xs font-medium text-zinc-300 mb-1">
                        Số điện thoại / Zalo nhận báo giá *
                      </label>
                      <input
                        id="hero-lead-phone"
                        type="tel"
                        value={leadPhone}
                        onChange={(e) => setLeadPhone(e.target.value)}
                        placeholder="0973 464 486"
                        className="w-full px-3 py-2.5 rounded-lg bg-[#0B0F17] border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D7150E]"
                      />
                      {leadErrors.phone && (
                        <p className="text-[11px] text-red-400 mt-1">{leadErrors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="hero-lead-need" className="block text-xs font-medium text-zinc-300 mb-1">
                        Thiết bị &amp; số lượng dự kiến *
                      </label>
                      <textarea
                        id="hero-lead-need"
                        rows={2}
                        value={leadNeed}
                        onChange={(e) => setLeadNeed(e.target.value)}
                        placeholder="VD: 10 thùng Cat6 CommScope, 2 Tủ Rack 20U, 3 Switch PoE 24P..."
                        className="w-full px-3 py-2 rounded-lg bg-[#0B0F17] border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D7150E]"
                      />
                      {leadErrors.need && (
                        <p className="text-[11px] text-red-400 mt-1">{leadErrors.need}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-lg bg-[#D7150E] hover:bg-[#B0100A] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Gửi yêu cầu báo giá ngay</span>
                    </button>

                    <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1">
                      <span className="inline-flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        Bảo mật thông tin dự án
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        Kèm file Excel &amp; PDF
                      </span>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
