import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  Headphones,
  Phone,
  X,
} from 'lucide-react';
import { CONSULTANTS } from '../data/catalog';
import type { Product } from '../types/store';

interface FloatingWidgetsProps {
  recentProducts: Product[];
  hasCompareBar: boolean;
  onSelectProduct: (productId: string) => void;
  onOpenQuote: (defaultProduct?: string) => void;
}

/**
 * Unified Hulatech Engineer Concierge Dock (xl+ desktop only; zero overlap on Mobile/Tablet).
 * Replaces legacy stacked colored contact circles with one clean carbon/crimson concierge trigger.
 */
export const FloatingWidgets: React.FC<FloatingWidgetsProps> = ({
  hasCompareBar,
}) => {
  const [dockOpen, setDockOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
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
    <aside
      aria-label="Trợ lý kỹ sư Hulatech"
      className={`hidden xl:flex fixed right-5 ${bottomOffset} z-30 flex-col items-end gap-2.5 transition-all`}
    >
      {dockOpen && (
        <div className="w-80 bg-white border border-[#DCE0E8] rounded-2xl shadow-2xl overflow-hidden mb-1">
          <div className="px-4 py-3 bg-[#0B0C0E] border-t-[3px] border-t-[#DC0A0A] text-white flex items-center justify-between">
            <div>
              <div className="text-xs font-bold">Kỹ sư tư vấn Hulatech</div>
              <div className="text-[11px] text-zinc-400">Hỗ trợ dự toán &amp; CO/CQ trong 15 phút</div>
            </div>
            <button
              type="button"
              onClick={() => setDockOpen(false)}
              aria-label="Đóng bảng kỹ sư tư vấn"
              className="p-1 rounded-lg hover:bg-white/10 text-zinc-300 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="px-4 py-2 bg-[#F5F6F8] border-b border-[#E2E5EB] flex items-center gap-1.5 text-xs font-bold text-[#0B0C0E]">
            <Phone className="w-3.5 h-3.5 text-[#DC0A0A]" />
            <span>Hotline &amp; Zalo</span>
          </div>

          <div className="divide-y divide-zinc-100">
            {CONSULTANTS.map((c) => (
              <div key={c.id} className="px-4 py-2.5 flex items-center justify-between gap-2 text-xs">
                <div className="min-w-0">
                  <div className="font-bold text-[#111318]">{c.name}</div>
                  <div className="text-[11px] text-zinc-500 truncate">{c.role}</div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={`tel:${c.zalo}`}
                    className="font-mono-tech font-bold text-[#DC0A0A] hover:underline"
                  >
                    {c.phone}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyPhone(c.id, c.zalo)}
                    aria-label={`Sao chép số ${c.name}`}
                    className="p-1 text-zinc-400 hover:text-[#111318] cursor-pointer"
                  >
                    {copiedId === c.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <a
                    href={`https://zalo.me/${c.zalo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Nhắn Zalo ${c.name} (${c.phone})`}
                    className="px-2 py-0.5 rounded bg-[#0068FF] hover:bg-[#0055D4] text-white text-[10px] font-bold inline-flex items-center transition-colors cursor-pointer"
                  >
                    Zalo
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-2">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Cuộn lên đầu trang"
            title="Lên đầu trang"
            className="w-10 h-10 rounded-xl bg-white border border-[#DCE0E8] hover:border-[#DC0A0A] text-zinc-700 hover:text-[#DC0A0A] shadow-md flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setDockOpen((v) => !v)}
          aria-expanded={dockOpen}
          aria-label="Mở hỗ trợ kỹ sư Hulatech"
          className="h-11 pl-2 pr-4 rounded-xl bg-[#0B0C0E] hover:bg-[#1A1C21] text-white text-xs font-bold shadow-xl border border-[#DC0A0A]/60 inline-flex items-center gap-2.5 transition-colors cursor-pointer"
        >
          <span className="w-7 h-7 rounded-lg hlt-brand-gradient flex items-center justify-center shrink-0">
            <Headphones className="w-3.5 h-3.5 text-white" />
          </span>
          <span>Kỹ sư tư vấn</span>
        </button>
      </div>
    </aside>
  );
};
