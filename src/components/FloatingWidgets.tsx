import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  Eye,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { CONSULTANTS } from '../data/catalog';
import type { Product } from '../types/store';
import { formatVnd } from '../utils/storeLogic';
import { ProductVisual } from './BrandVisuals';

interface FloatingWidgetsProps {
  recentProducts: Product[];
  hasCompareBar: boolean;
  onSelectProduct: (productId: string) => void;
  onOpenQuote: (defaultProduct?: string) => void;
}

export const FloatingWidgets: React.FC<FloatingWidgetsProps> = ({
  recentProducts,
  hasCompareBar,
  onSelectProduct,
  onOpenQuote,
}) => {
  const [recentOpen, setRecentOpen] = useState(false);
  const [activeContactPanel, setActiveContactPanel] = useState<'zalo' | 'hotline' | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const copyPhone = (id: string, num: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(num).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const bottomOffset = hasCompareBar ? 'bottom-20' : 'bottom-5';

  return (
    <>
      {/* Bottom-Left: "Đã xem (N)" Recently Viewed Widget (Exact VTX UX) */}
      {recentProducts.length > 0 && (
        <div className={`hidden xl:block fixed left-4 ${bottomOffset} z-30 transition-all`}>
          {recentOpen && (
            <div className="mb-2.5 w-80 bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-900 text-white flex items-center justify-between">
                <span className="text-xs font-bold">
                  Sản phẩm đã xem ({recentProducts.length})
                </span>
                <button
                  type="button"
                  onClick={() => setRecentOpen(false)}
                  aria-label="Đóng danh sách đã xem"
                  className="p-0.5 hover:text-red-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                {recentProducts.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setRecentOpen(false);
                      onSelectProduct(p.id);
                    }}
                    className="w-full flex items-center gap-2.5 p-2.5 hover:bg-[#FEF2F2] text-left cursor-pointer"
                  >
                    <div className="w-12 h-10 bg-white border border-slate-100 rounded p-0.5 shrink-0">
                      <ProductVisual variant={p.visual} alt={p.name} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-slate-800 line-clamp-1">
                        {p.name}
                      </div>
                      <div className="text-xs font-bold text-[#D7150E] tabular-nums">
                        {formatVnd(p.price)}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setRecentOpen((v) => !v)}
            className="flex items-center gap-2.5 pl-2 pr-3.5 py-2 rounded-full bg-white border border-slate-200 shadow-lg hover:border-[#D7150E] transition-colors cursor-pointer"
          >
            <span className="w-7 h-7 rounded-full bg-[#FEF2F2] text-[#D7150E] flex items-center justify-center">
              <Eye className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-slate-800">Đã xem</span>
            <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#D7150E] text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
              {recentProducts.length}
            </span>
          </button>
        </div>
      )}

      {/* Bottom-Right: Quick Contact Channels Stack (Wide Desktop xl+ only; zero overlap on Tablet/Mobile) */}
      <aside
        aria-label="Liên hệ nhanh"
        className={`hidden xl:flex fixed right-4 ${bottomOffset} z-30 flex-col items-end gap-2.5 transition-all`}
      >
        {activeContactPanel && (
          <div className="w-72 bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden mb-1">
            <div className="px-4 py-2.5 bg-[#D7150E] text-white flex items-center justify-between">
              <span className="text-xs font-bold">
                {activeContactPanel === 'zalo'
                  ? 'Hỗ trợ Zalo Kinh doanh'
                  : 'Danh sách Hotline Hulatech'}
              </span>
              <button
                type="button"
                onClick={() => setActiveContactPanel(null)}
                aria-label="Đóng danh sách liên hệ"
                className="p-0.5 hover:bg-white/15 rounded cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="divide-y divide-slate-100">
              {CONSULTANTS.slice(0, 4).map((c) => (
                <div key={c.id} className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-slate-900">{c.name}</div>
                    <div className="text-[11px] text-slate-500">{c.role}</div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={activeContactPanel === 'zalo' ? `https://zalo.me/${c.zalo}` : `tel:${c.zalo}`}
                      target={activeContactPanel === 'zalo' ? '_blank' : undefined}
                      rel="noreferrer"
                      className="font-mono-tech font-bold text-[#D7150E] hover:underline"
                    >
                      {c.phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyPhone(c.id, c.zalo)}
                      aria-label={`Sao chép số ${c.name}`}
                      className="p-1 text-slate-400 hover:text-[#D7150E] cursor-pointer"
                    >
                      {copiedId === c.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setActiveContactPanel(null);
            onOpenQuote();
          }}
          aria-label="Mở biểu mẫu tư vấn và báo giá nhanh"
          title="Yêu cầu báo giá nhanh"
          className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        <button
          type="button"
          onClick={() =>
            setActiveContactPanel((cur) => (cur === 'zalo' ? null : 'zalo'))
          }
          aria-label="Hiện danh sách Zalo"
          title="Chat Zalo kinh doanh"
          className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-[11px] sm:text-xs font-extrabold shadow-lg flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
        >
          Zalo
        </button>

        <button
          type="button"
          onClick={() =>
            setActiveContactPanel((cur) => (cur === 'hotline' ? null : 'hotline'))
          }
          aria-label="Hiện danh sách hotline"
          title="Hotline tư vấn"
          className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#D7150E] hover:bg-[#950C07] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
        >
          <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Cuộn lên đầu trang"
            title="Lên đầu trang"
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white border border-slate-200 hover:border-[#D7150E] text-slate-700 hover:text-[#D7150E] shadow-md flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
      </aside>
    </>
  );
};
