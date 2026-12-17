import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  FileText,
  LayoutGrid,
  Menu,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { ARTICLES, CATEGORIES, COMPANY_INFO, PRODUCTS } from '../data/catalog';
import type { AppView, SearchScope } from '../types/store';
import {
  filterAndSortProducts,
  formatVnd,
  searchArticles,
} from '../utils/storeLogic';
import { HulatechLogo, ProductVisual } from './BrandVisuals';
import { CategorySidebar } from './CategorySidebar';

interface HeaderProps {
  currentView: AppView;
  cartCount: number;
  cartSubtotal: number;
  mobileSearchOpen?: boolean;
  onMobileSearchOpenChange?: (open: boolean) => void;
  onNavigate: (view: AppView) => void;
  onOpenCart: () => void;
  onOpenQuote: (defaultProduct?: string) => void;
  onQuickAdd: (productId: string) => void;
}

const NAV_LINKS: Array<{ label: string; view: AppView }> = [
  { label: 'Sản phẩm', view: { type: 'catalog', title: 'Tất cả sản phẩm' } },
  { label: 'Khuyến mại', view: { type: 'catalog', promoOnly: true, title: 'Sản phẩm khuyến mại' } },
  { label: 'Tin tức', view: { type: 'news' } },
  { label: 'Video', view: { type: 'videos' } },
  { label: 'Liên hệ', view: { type: 'contact' } },
];

export const Header: React.FC<HeaderProps> = ({
  currentView,
  cartCount,
  cartSubtotal,
  mobileSearchOpen: controlledMobileSearch,
  onMobileSearchOpenChange,
  onNavigate,
  onOpenCart,
  onOpenQuote,
  onQuickAdd,
}) => {
  const [searchScope, setSearchScope] = useState<SearchScope>('products');
  const [searchText, setSearchText] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [internalMobileSearch, setInternalMobileSearch] = useState(false);

  const mobileSearchOpen = controlledMobileSearch ?? internalMobileSearch;
  const setMobileSearchOpen = (open: boolean) => {
    setInternalMobileSearch(open);
    onMobileSearchOpenChange?.(open);
  };

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (mobileSearchOpen) {
      setTimeout(() => mobileSearchInputRef.current?.focus(), 50);
    }
  }, [mobileSearchOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
      if (megaMenuRef.current && !megaMenuRef.current.contains(e.target as Node)) {
        setMegaMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchFocused(false);
        setMegaMenuOpen(false);
        setMobileMenuOpen(false);
        setMobileSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const searchSuggestions = useMemo(() => {
    const q = searchText.trim();
    if (!q) return { products: [], articles: [] };
    if (searchScope === 'products') {
      const products = filterAndSortProducts(PRODUCTS, {
        categoryId: 'all',
        subcategoryId: 'all',
        brand: 'all',
        query: q,
        priceRange: 'all',
        shipping: 'all',
        promoOnly: false,
        sort: 'popular',
      }).slice(0, 5);
      return { products, articles: [] };
    }
    return { products: [], articles: searchArticles(ARTICLES, q).slice(0, 5) };
  }, [searchText, searchScope]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchText.trim();
    setSearchFocused(false);
    setMobileSearchOpen(false);
    if (searchScope === 'products') {
      onNavigate({
        type: 'catalog',
        query: q,
        title: q ? `Kết quả tìm kiếm: "${q}"` : 'Tất cả sản phẩm',
      });
    } else {
      onNavigate({ type: 'news', query: q });
    }
  };

  const isNavActive = (item: AppView): boolean => {
    if (item.type !== currentView.type) return false;
    if (item.type === 'catalog' && currentView.type === 'catalog') {
      return Boolean(item.promoOnly) === Boolean(currentView.promoOnly);
    }
    return true;
  };

  return (
    <header className="w-full sticky top-0 z-40">
      {/* Primary Single-Row Brand Header with Official Signal Red Crest (No top promo bar) */}
      <div className="bg-white/95 backdrop-blur-md border-t-[3px] border-t-[#DC0A0A] border-b border-[#E2E5EB] shadow-xs">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-3 md:gap-4 lg:gap-5">
          {/* Zone 1: Brand + Category Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở menu danh mục"
              className="lg:hidden p-2 -ml-1 rounded-lg text-[#0B0C0E] hover:bg-[#FFF1F1] hover:text-[#DC0A0A] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ type: 'home' })}
              aria-label="Trang chủ Hulatech Thịnh Phát"
              className="cursor-pointer text-left shrink-0"
            >
              <HulatechLogo compact />
            </button>

            {/* Architectural Mega-Menu Trigger (Visible on Tablet md+ & Desktop) */}
            <div ref={megaMenuRef} className="relative hidden md:block ml-1 lg:ml-2">
              <button
                type="button"
                onClick={() => setMegaMenuOpen((prev) => !prev)}
                aria-expanded={megaMenuOpen}
                aria-label="Danh mục sản phẩm"
                className={`h-9 px-3 lg:px-3.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 lg:gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  megaMenuOpen
                    ? 'bg-[#0B0C0E] border-[#0B0C0E] text-white'
                    : 'bg-[#F5F6F8] border-[#E2E5EB] text-[#0B0C0E] hover:border-[#DC0A0A] hover:text-[#DC0A0A] hover:bg-[#FFF5F5]'
                }`}
              >
                <LayoutGrid className={`w-3.5 h-3.5 ${megaMenuOpen ? 'text-[#FF3B3B]' : 'text-[#DC0A0A]'}`} />
                <span>Danh mục</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${megaMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {megaMenuOpen && (
                <div className="absolute left-0 top-[calc(100%+10px)] z-50 w-[280px]">
                  <CategorySidebar
                    onSelectCategory={(categoryId, subcategoryId, brand) => {
                      setMegaMenuOpen(false);
                      onNavigate({ type: 'catalog', categoryId, subcategoryId, brand });
                    }}
                    onViewAll={() => {
                      setMegaMenuOpen(false);
                      onNavigate({ type: 'catalog', title: 'Tất cả sản phẩm' });
                    }}
                    className="shadow-2xl border-zinc-200"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Zone 2: Modern Unified Command Search + Instant Quick-Add Suggestions */}
          <div ref={searchContainerRef} className="relative flex-1 min-w-0 max-w-[420px] hidden md:block">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center h-10 bg-[#F5F6F8] border border-[#E2E5EB] rounded-lg focus-within:bg-white focus-within:border-[#DC0A0A] focus-within:ring-2 focus-within:ring-[#DC0A0A]/15 transition-all"
            >
              <label htmlFor="header-search-scope" className="sr-only">
                Loại nội dung tìm kiếm
              </label>
              <select
                id="header-search-scope"
                value={searchScope}
                onChange={(e) => setSearchScope(e.target.value as SearchScope)}
                className="hidden lg:block h-full pl-3 pr-1.5 bg-transparent text-xs font-semibold text-zinc-600 border-r border-[#E2E5EB] focus:outline-none cursor-pointer shrink-0"
              >
                <option value="products">Sản phẩm</option>
                <option value="articles">Bài viết</option>
              </select>
              <label htmlFor="header-search-input" className="sr-only">
                Tìm kiếm sản phẩm, thương hiệu, mã hàng
              </label>
              <input
                id="header-search-input"
                type="search"
                value={searchText}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder={
                  searchScope === 'products'
                    ? 'Tìm cáp Cat6, Tủ Rack, Switch PoE, mã SP...'
                    : 'Tìm bài viết kỹ thuật, hướng dẫn...'
                }
                className="flex-1 min-w-0 h-full px-3 text-sm bg-transparent text-[#0B0C0E] placeholder:text-zinc-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Tìm kiếm"
                className="h-8 px-3 mr-1 rounded-md bg-[#0B0C0E] hover:bg-[#DC0A0A] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Tìm</span>
              </button>
            </form>

            {/* Live Instant Search Dropdown with 1-Click Add */}
            {searchFocused && searchText.trim().length > 0 && (
              <div
                role="listbox"
                aria-label="Gợi ý tìm kiếm"
                className="absolute left-0 right-0 top-[calc(100%+6px)] bg-white border border-zinc-200 rounded-xl shadow-2xl overflow-hidden z-50"
              >
                {searchScope === 'products' ? (
                  searchSuggestions.products.length > 0 ? (
                    <div className="divide-y divide-zinc-100">
                      {searchSuggestions.products.map((prod) => (
                        <div
                          key={prod.id}
                          className="flex items-center gap-3 p-2.5 hover:bg-zinc-50 transition-colors"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setSearchFocused(false);
                              onNavigate({ type: 'product', productId: prod.id });
                            }}
                            className="flex items-center gap-3 flex-1 min-w-0 text-left cursor-pointer"
                          >
                            <div className="w-11 h-10 bg-zinc-50 border border-zinc-100 rounded-md overflow-hidden shrink-0">
                              <ProductVisual variant={prod.visual} alt={prod.name} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-semibold text-zinc-900 line-clamp-1">
                                {prod.name}
                              </div>
                              <div className="flex items-center gap-2 mt-0.5 text-[11px]">
                                <span className="font-mono-tech text-zinc-400">{prod.sku}</span>
                                <span className="text-zinc-300">·</span>
                                <span className="font-bold text-[#DC0A0A] tabular-nums">
                                  {formatVnd(prod.price)}
                                </span>
                              </div>
                            </div>
                          </button>
                          {prod.price !== null && (
                            <button
                              type="button"
                              onClick={() => {
                                onQuickAdd(prod.id);
                                setSearchFocused(false);
                              }}
                              aria-label={`Thêm nhanh ${prod.name} vào giỏ`}
                              className="px-2.5 py-1.5 rounded-md bg-[#F5F6F8] hover:bg-[#DC0A0A] text-[#0B0C0E] hover:text-white text-[11px] font-bold inline-flex items-center gap-1 transition-colors shrink-0 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                              <span>Giỏ</span>
                            </button>
                          )}
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="w-full py-2.5 text-center text-xs font-bold text-[#DC0A0A] bg-[#F5F6F8] hover:bg-[#FFF1F1] cursor-pointer"
                      >
                        Xem tất cả kết quả cho &ldquo;{searchText}&rdquo; →
                      </button>
                    </div>
                  ) : (
                    <div className="p-4 text-xs text-zinc-500 text-center">
                      Không tìm thấy mã sản phẩm &ldquo;{searchText}&rdquo;.
                    </div>
                  )
                ) : searchSuggestions.articles.length > 0 ? (
                  <div className="divide-y divide-zinc-100">
                    {searchSuggestions.articles.map((art) => (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => {
                          setSearchFocused(false);
                          onNavigate({ type: 'news', articleId: art.id });
                        }}
                        className="w-full p-3 text-left hover:bg-zinc-50 transition-colors cursor-pointer"
                      >
                        <div className="text-xs font-semibold text-zinc-900 line-clamp-1">
                          {art.title}
                        </div>
                        <div className="text-[11px] text-zinc-500 mt-0.5">
                          {art.category} · {art.date}
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-xs text-zinc-500 text-center">
                    Không tìm thấy bài viết phù hợp.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Zone 3: Concise Clean Nav Links + Mobile Search Trigger + Primary Cart CTA */}
          <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 xl:gap-5 shrink-0">
            <nav
              aria-label="Điều hướng chính"
              className="hidden lg:flex items-center gap-3.5 xl:gap-5"
            >
              {NAV_LINKS.map((item) => {
                const active = isNavActive(item.view);
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => onNavigate(item.view)}
                    className={`text-[13px] xl:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
                      active
                        ? 'text-[#DC0A0A] border-b-2 border-[#DC0A0A] font-bold'
                        : 'text-zinc-700 hover:text-[#DC0A0A]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              aria-label={mobileSearchOpen ? 'Đóng thanh tìm kiếm' : 'Mở tìm kiếm nhanh'}
              aria-expanded={mobileSearchOpen}
              className="md:hidden h-10 w-10 rounded-lg border border-[#E2E5EB] bg-[#F5F6F8] hover:bg-[#FFF1F1] hover:border-[#DC0A0A] hover:text-[#DC0A0A] text-[#0B0C0E] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
            >
              {mobileSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Giỏ hàng ${cartCount} sản phẩm`}
              className="h-10 px-3 sm:px-3.5 rounded-lg hlt-brand-gradient text-white flex items-center gap-2 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-sm shadow-red-600/20"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#0B0C0E] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline text-xs font-bold tabular-nums">
                {cartCount > 0 && cartSubtotal > 0 ? formatVnd(cartSubtotal) : `Giỏ (${cartCount})`}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Expandable Instant Search Panel (< md) */}
        {mobileSearchOpen && (
          <div className="md:hidden border-t border-[#E2E5EB] bg-white px-4 py-3 shadow-lg">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center h-10 bg-[#F5F6F8] border border-zinc-300 rounded-lg focus-within:bg-white focus-within:border-[#DC0A0A] overflow-hidden"
            >
              <label htmlFor="mobile-instant-search" className="sr-only">
                Tìm kiếm sản phẩm trên di động
              </label>
              <input
                ref={mobileSearchInputRef}
                id="mobile-instant-search"
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Tìm cáp Cat6, Tủ Rack, Switch PoE..."
                className="flex-1 min-w-0 h-full px-3 text-sm bg-transparent text-[#0B0C0E] placeholder:text-zinc-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Tìm kiếm ngay"
                className="h-full px-3.5 hlt-brand-gradient text-white text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Tìm</span>
              </button>
            </form>

            {searchText.trim().length > 0 && searchSuggestions.products.length > 0 && (
              <div className="mt-2.5 divide-y divide-zinc-100 border border-zinc-200 rounded-xl overflow-hidden bg-white max-h-[52vh] overflow-y-auto">
                {searchSuggestions.products.map((prod) => (
                  <div key={prod.id} className="flex items-center gap-2.5 p-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileSearchOpen(false);
                        onNavigate({ type: 'product', productId: prod.id });
                      }}
                      className="flex items-center gap-2.5 flex-1 min-w-0 text-left cursor-pointer"
                    >
                      <div className="w-10 h-9 bg-zinc-50 border border-zinc-100 rounded overflow-hidden shrink-0">
                        <ProductVisual variant={prod.visual} alt={prod.name} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold text-zinc-900 line-clamp-1">
                          {prod.name}
                        </div>
                        <div className="text-[11px] font-bold text-[#DC0A0A] tabular-nums">
                          {formatVnd(prod.price)}
                        </div>
                      </div>
                    </button>
                    {prod.price !== null && (
                      <button
                        type="button"
                        onClick={() => {
                          onQuickAdd(prod.id);
                          setMobileSearchOpen(false);
                        }}
                        className="px-2.5 py-1.5 rounded-md bg-zinc-100 hover:bg-[#DC0A0A] text-zinc-700 hover:text-white text-[11px] font-bold shrink-0 cursor-pointer"
                      >
                        + Giỏ
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Menu điều hướng di động"
        >
          <div className="fixed inset-0 bg-black/55" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative z-10 w-[86%] max-w-[340px] bg-white h-full flex flex-col shadow-2xl border-t-[3px] border-t-[#DC0A0A]">
            <div className="px-4 py-3.5 border-b border-[#E2E5EB] flex items-center justify-between">
              <HulatechLogo compact />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Đóng menu"
                className="p-2 rounded-lg text-zinc-500 hover:bg-zinc-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 border-b border-zinc-100">
              <form
                onSubmit={(e) => {
                  handleSearchSubmit(e);
                  setMobileMenuOpen(false);
                }}
                className="flex items-center border border-zinc-300 rounded-lg overflow-hidden focus-within:border-[#DC0A0A]"
              >
                <input
                  type="search"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Tìm sản phẩm, mã hàng..."
                  className="flex-1 px-3 py-2.5 text-sm focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Tìm kiếm di động"
                  className="px-3.5 py-2.5 hlt-brand-gradient text-white"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-5">
              <div>
                <div className="text-xs font-bold text-zinc-400 mb-2">Danh mục sản phẩm</div>
                <div className="space-y-1">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onNavigate({ type: 'catalog', categoryId: cat.id });
                      }}
                      className="w-full py-2.5 px-3 rounded-lg text-left text-sm font-medium text-[#0B0C0E] hover:bg-[#FFF1F1] hover:text-[#DC0A0A] flex items-center justify-between"
                    >
                      <span>{cat.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#E2E5EB] pt-4 space-y-1">
                {NAV_LINKS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onNavigate(item.view);
                    }}
                    className="w-full py-2 px-3 rounded-lg text-left text-sm font-semibold text-[#0B0C0E] hover:bg-[#F5F6F8]"
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigate({ type: 'about' });
                  }}
                  className="w-full py-2 px-3 rounded-lg text-left text-sm font-semibold text-[#0B0C0E] hover:bg-[#F5F6F8]"
                >
                  Về Hulatech Thịnh Phát
                </button>
              </div>
            </div>

            <div className="p-4 bg-[#F5F6F8] border-t border-[#E2E5EB] space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full py-2.5 rounded-lg hlt-brand-gradient text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm"
              >
                <FileText className="w-4 h-4" />
                <span>Nhận báo giá dự án (15 phút)</span>
              </button>
              <a
                href={`tel:${COMPANY_INFO.hotlineRaw}`}
                className="w-full py-2.5 rounded-lg bg-white border border-zinc-300 text-[#0B0C0E] text-sm font-bold flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#DC0A0A]" />
                <span>Hotline: {COMPANY_INFO.hotline}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
