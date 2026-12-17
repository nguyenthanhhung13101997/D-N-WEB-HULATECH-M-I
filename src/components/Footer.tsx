import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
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
    <footer className="mt-8 bg-[#0B0C0E] text-zinc-300 border-t-[3px] border-t-[#DC0A0A]">
      {/* Top Architectural B2B Price-List & Partnership Band */}
      <div className="border-b border-white/10 bg-gradient-to-r from-[#DC0A0A]/12 via-transparent to-transparent">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-1.5">
            <div className="text-xs font-extrabold uppercase tracking-wide text-[#FF4D4D]">
              Cập nhật bảng giá kho hàng tuần cho nhà thầu &amp; doanh nghiệp
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Nhận bảng giá đại lý &amp; chứng từ CO/CQ mẫu
            </h2>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-400">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Đăng ký thành công! Bảng giá kho mới nhất sẽ được gửi đến email của bạn.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="flex flex-col sm:flex-row gap-2.5">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Nhập email nhận bảng giá
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Nhập email công ty (VD: muahang@doanhnghiep.vn)"
                  className="flex-1 h-11 px-4 rounded-xl bg-white/8 border border-white/15 text-white text-sm placeholder:text-zinc-400 focus:outline-none focus:border-[#DC0A0A]"
                />
                <button
                  type="submit"
                  className="h-11 px-5 rounded-xl hlt-brand-gradient text-white text-xs font-bold whitespace-nowrap cursor-pointer transition-all shadow-sm shadow-red-600/25"
                >
                  Nhận bảng giá
                </button>
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="h-11 px-4 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <span>Báo giá 15p</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF4D4D]" />
                </button>
              </form>
            )}
            {error && <p className="text-xs text-[#FF4D4D] mt-1.5">{error}</p>}
          </div>
        </div>
      </div>

      {/* Main 4-Column Architectural Directory (Clean, zero Zalo OA card) */}
      <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.15fr] gap-8">
        {/* Col 1: Brand Identity */}
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => {
              onNavigate({ type: 'home' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-pointer text-left"
          >
            <HulatechLogo inverted />
          </button>
          <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
            {COMPANY_INFO.tagline}. Cam kết 100% thiết bị chính hãng, cấp đầy đủ CO/CQ, xuất hóa đơn
            VAT trong ngày và chiết khấu tốt nhất cho nhà thầu ELV toàn quốc.
          </p>
          <div className="text-xs text-zinc-400">
            Thanh toán: Chuyển khoản công ty · Xuất VAT · COD · Hợp đồng dự án B2B
          </div>
        </div>

        {/* Col 2: Danh mục & Giải pháp */}
        <div>
          <h3 className="font-display text-sm font-bold text-white mb-3.5">
            Thiết bị &amp; Giải pháp
          </h3>
          <ul className="space-y-2.5 text-xs text-zinc-400">
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'catalog', categoryId: 'cap-cac-loai' })}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Dây cáp mạng đồng &amp; Cáp quang
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'catalog', categoryId: 'tu-rack' })}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Tủ Rack treo tường &amp; Tủ Server
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'catalog', categoryId: 'thiet-bi-mang' })}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Switch PoE+, Wi-Fi 7 &amp; NAS
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'news' })}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Tài liệu kỹ thuật &amp; Tin tức
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'videos' })}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Video kiểm định kho hàng
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Hỗ trợ khách hàng */}
        <div>
          <h3 className="font-display text-sm font-bold text-white mb-3.5">
            Chính sách &amp; Hỗ trợ
          </h3>
          <ul className="space-y-2.5 text-xs text-zinc-400">
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'about' })}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Giới thiệu Hulatech Thịnh Phát
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'payment' })}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Hướng dẫn thanh toán &amp; Xuất VAT
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'about' })}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Chính sách bảo hành chính hãng
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'about' })}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Giao hàng hỏa tốc &amp; Đổi trả 7 ngày
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'contact' })}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Liên hệ phòng kinh doanh dự án
              </button>
            </li>
          </ul>
        </div>

        {/* Col 4: Tổng kho & Liên hệ */}
        <div>
          <h3 className="font-display text-sm font-bold text-white mb-3.5">
            Tổng kho Hà Nội &amp; Liên hệ
          </h3>
          <ul className="space-y-2.5 text-xs text-zinc-400">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#FF3B3B] shrink-0 mt-0.5" />
              <span>{COMPANY_INFO.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#FF3B3B] shrink-0" />
              <span>
                Hotline:{' '}
                <a
                  href={`tel:${COMPANY_INFO.hotlineRaw}`}
                  className="font-bold text-white hover:text-[#FF4D4D]"
                >
                  {COMPANY_INFO.hotline}
                </a>
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#FF3B3B] shrink-0" />
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">
                {COMPANY_INFO.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#FF3B3B] shrink-0" />
              <span>{COMPANY_INFO.workingHours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Quiet Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#07080A]">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 xl:pr-56 py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-zinc-400">
          <div>
            © 2026 <strong className="text-zinc-200">{COMPANY_INFO.companyName}</strong> · MST:{' '}
            {COMPANY_INFO.taxCode} · {COMPANY_INFO.website}
          </div>
          <div className="flex items-center gap-3 font-medium text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#FF3B3B]" />
              Đã thông báo Bộ Công Thương
            </span>
            <span aria-hidden="true">·</span>
            <span>CO/CQ &amp; VAT chuẩn doanh nghiệp</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
