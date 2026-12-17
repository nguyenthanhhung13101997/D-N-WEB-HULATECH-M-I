import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  CreditCard,
  Mail,
  MapPin,
  Phone,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';
import type { AppView } from '../types/store';
import { validateEmail } from '../utils/storeLogic';
import { HulatechLogo } from './BrandVisuals';

interface FooterProps {
  onNavigate: (view: AppView) => void;
  onOpenQuote: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenQuote }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="mt-10 bg-white border-t border-slate-200">
      {/* Top Strip: Payment Methods + Newsletter Signup (Exact VTX Footer Band) */}
      <div className="bg-slate-900 text-white">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-red-300 mb-2">
              Chấp nhận thanh toán
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-200">
              {['Chuyển khoản ngân hàng', 'Xuất hóa đơn VAT', 'Tiền mặt / COD', 'Hợp đồng dự án B2B'].map(
                (label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => onNavigate({ type: 'payment' })}
                    className="px-3 py-1.5 rounded bg-white/10 hover:bg-[#D7150E] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                )
              )}
            </div>
          </div>

          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-red-300 mb-2">
              Đăng ký nhận bảng giá &amp; thông tin khuyến mãi
            </div>
            {subscribed ? (
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>Đăng ký thành công! Bảng giá mới nhất sẽ được gửi đến email của bạn.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="flex flex-col sm:flex-row gap-2">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Nhập email nhận tin khuyến mãi
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Nhập email của bạn (VD: kythuat@congty.vn)"
                  className="flex-1 h-10 px-3.5 rounded-md bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D7150E]"
                />
                <button
                  type="submit"
                  className="h-10 px-5 rounded-md bg-[#D7150E] hover:bg-[#950C07] text-white text-xs font-bold uppercase tracking-wide whitespace-nowrap cursor-pointer"
                >
                  Đăng ký
                </button>
              </form>
            )}
            {error && <p className="text-xs text-red-300 mt-1">{error}</p>}
          </div>
        </div>
      </div>

      {/* Main 4-Column Footer */}
      <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-8">
        {/* Col 1: Brand + Zalo OA Card */}
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => {
              onNavigate({ type: 'home' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-pointer"
          >
            <HulatechLogo />
          </button>
          <p className="text-xs text-slate-600 leading-relaxed">
            {COMPANY_INFO.tagline}. Cam kết 100% sản phẩm chính hãng, đầy đủ CO/CQ, hỗ trợ tư vấn giải pháp và chiết khấu dự án tốt nhất.
          </p>

          {/* Zalo OA Card matching VTX */}
          <div className="p-3.5 rounded-lg bg-[#FEF2F2] border border-[#D7150E]/20 flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-md bg-white border border-slate-200 flex items-center justify-center text-[#D7150E] shrink-0">
              <QrCode className="w-8 h-8" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-extrabold text-slate-900">Theo dõi Zalo OA Hulatech</div>
              <div className="text-[11px] text-slate-600 mt-0.5">
                Zalo KD: <strong>{COMPANY_INFO.zalo}</strong> · Nhận báo giá nhanh
              </div>
              <button
                type="button"
                onClick={onOpenQuote}
                className="mt-1 text-xs font-bold text-[#D7150E] hover:underline cursor-pointer"
              >
                Gửi yêu cầu báo giá ngay →
              </button>
            </div>
          </div>
        </div>

        {/* Col 2: Giới thiệu chung */}
        <div>
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide mb-3.5">
            Giới thiệu chung
          </h3>
          <ul className="space-y-2.5 text-xs text-slate-600">
            <li>
              <button type="button" onClick={() => onNavigate({ type: 'about' })} className="hover:text-[#D7150E] cursor-pointer">
                Giới thiệu Hulatech Thịnh Phát
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate({ type: 'contact' })} className="hover:text-[#D7150E] cursor-pointer">
                Liên hệ &amp; Địa chỉ kho hàng
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate({ type: 'news' })} className="hover:text-[#D7150E] cursor-pointer">
                Tin tức công nghệ &amp; dự án
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate({ type: 'videos' })} className="hover:text-[#D7150E] cursor-pointer">
                Video Review thiết bị
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() =>
                  onNavigate({ type: 'catalog', promoOnly: true, title: 'Sản phẩm Khuyến mại' })
                }
                className="hover:text-[#D7150E] cursor-pointer"
              >
                Chương trình khuyến mại
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Hướng dẫn & Chính sách */}
        <div>
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide mb-3.5">
            Hướng dẫn &amp; Chính sách
          </h3>
          <ul className="space-y-2.5 text-xs text-slate-600">
            <li>
              <button type="button" onClick={() => onNavigate({ type: 'checkout' })} className="hover:text-[#D7150E] cursor-pointer">
                Hướng dẫn đặt hàng &amp; xuất VAT
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate({ type: 'payment' })} className="hover:text-[#D7150E] cursor-pointer">
                Hướng dẫn thanh toán
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate({ type: 'about' })} className="hover:text-[#D7150E] cursor-pointer">
                Chính sách bảo hành chính hãng
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate({ type: 'about' })} className="hover:text-[#D7150E] cursor-pointer">
                Chính sách giao hàng hỏa tốc
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate({ type: 'about' })} className="hover:text-[#D7150E] cursor-pointer">
                Chính sách đổi trả trong 7 ngày
              </button>
            </li>
          </ul>
        </div>

        {/* Col 4: Thông tin liên hệ */}
        <div>
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide mb-3.5">
            Thông tin liên hệ
          </h3>
          <ul className="space-y-2.5 text-xs text-slate-600">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#D7150E] shrink-0 mt-0.5" />
              <span>{COMPANY_INFO.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#D7150E] shrink-0" />
              <span>
                Hotline:{' '}
                <a href={`tel:${COMPANY_INFO.hotlineRaw}`} className="font-bold text-[#D7150E] hover:underline">
                  {COMPANY_INFO.hotline}
                </a>
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#D7150E] shrink-0" />
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[#D7150E]">
                {COMPANY_INFO.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#D7150E] shrink-0" />
              <span>{COMPANY_INFO.workingHours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal & Verified Strip */}
      <div className="border-t border-slate-200 bg-slate-50">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            © 2026 <strong>{COMPANY_INFO.companyName}</strong> · MST: {COMPANY_INFO.taxCode} ·
            Website: {COMPANY_INFO.website}
          </div>
          <div className="flex items-center gap-3 font-semibold text-slate-600">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-[#D7150E]" />
              Đã thông báo Bộ Công Thương
            </span>
            <span>·</span>
            <span>DMCA Protected</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
