import React from 'react';
import { FileText, Home, LayoutGrid, Search, ShoppingBag } from 'lucide-react';
import type { AppView } from '../types/store';

interface MobileBottomNavProps {
  currentView: AppView;
  cartCount: number;
  onNavigate: (view: AppView) => void;
  onOpenSearch: () => void;
  onOpenQuote: () => void;
  onOpenCart: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentView,
  cartCount,
  onNavigate,
  onOpenSearch,
  onOpenQuote,
  onOpenCart,
}) => {
  const isHome = currentView.type === 'home';
  const isCatalog = currentView.type === 'catalog';

  return (
    <nav
      aria-label="Điều hướng nhanh di động"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 backdrop-blur-md border-t border-[#E2E5EB] shadow-[0_-4px_16px_rgba(11,12,14,0.08)]"
    >
      <div className="grid grid-cols-5 h-full max-w-md mx-auto">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'home' })}
          className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors cursor-pointer ${
            isHome ? 'text-[#DC0A0A]' : 'text-zinc-500 hover:text-[#0B0C0E]'
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Trang chủ</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ type: 'catalog', title: 'Tất cả sản phẩm' })}
          className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors cursor-pointer ${
            isCatalog ? 'text-[#DC0A0A]' : 'text-zinc-500 hover:text-[#0B0C0E]'
          }`}
        >
          <LayoutGrid className="w-4 h-4" />
          <span>Danh mục</span>
        </button>

        <button
          type="button"
          onClick={onOpenSearch}
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-zinc-500 hover:text-[#0B0C0E] transition-colors cursor-pointer"
        >
          <Search className="w-4 h-4" />
          <span>Tìm kiếm</span>
        </button>

        <button
          type="button"
          onClick={onOpenQuote}
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold text-[#DC0A0A] cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          <span>Báo giá</span>
        </button>

        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Mở giỏ hàng (${cartCount} sản phẩm)`}
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-zinc-600 hover:text-[#DC0A0A] transition-colors cursor-pointer"
        >
          <span className="relative">
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#DC0A0A] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </span>
          <span>Giỏ hàng</span>
        </button>
      </div>
    </nav>
  );
};
