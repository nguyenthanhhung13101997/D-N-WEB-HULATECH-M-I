import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Filter, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, PARTNER_BRANDS, PRODUCTS } from '../data/catalog';
import type { AppView, CatalogFilterState, Product, SortOption } from '../types/store';
import { filterAndSortProducts, paginateItems } from '../utils/storeLogic';
import { ProductCard } from './ProductCard';

const MOBILE_PAGE_SIZE = 10; // 2 products per row x 5 rows
const DESKTOP_PAGE_SIZE = 12; // 3x4 on tablet, 4x3 on desktop

interface CatalogViewProps {
  initialCategoryId?: string;
  initialSubcategoryId?: string;
  initialBrand?: string;
  initialQuery?: string;
  initialPromoOnly?: boolean;
  pageTitle?: string;
  compareIds: string[];
  onNavigate: (view: AppView) => void;
  onToggleCompare: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onRequestQuote: (productName: string) => void;
  onQuickView?: (product: Product) => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  initialCategoryId,
  initialSubcategoryId,
  initialBrand,
  initialQuery,
  initialPromoOnly,
  pageTitle,
  compareIds,
  onNavigate,
  onToggleCompare,
  onAddToCart,
  onRequestQuote,
  onQuickView,
}) => {
  const [filters, setFilters] = useState<CatalogFilterState>({
    categoryId: initialCategoryId || 'all',
    subcategoryId: initialSubcategoryId || 'all',
    brand: initialBrand || 'all',
    query: initialQuery || '',
    priceRange: 'all',
    shipping: 'all',
    promoOnly: Boolean(initialPromoOnly),
    sort: 'popular',
  });
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false
  );
  const gridTopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(max-width: 639px)');
    const handleChange = () => setIsMobileViewport(media.matches);
    handleChange();
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    setFilters({
      categoryId: initialCategoryId || 'all',
      subcategoryId: initialSubcategoryId || 'all',
      brand: initialBrand || 'all',
      query: initialQuery || '',
      priceRange: 'all',
      shipping: 'all',
      promoOnly: Boolean(initialPromoOnly),
      sort: 'popular',
    });
    setCurrentPage(1);
  }, [initialCategoryId, initialSubcategoryId, initialBrand, initialQuery, initialPromoOnly]);

  const activeCategory = useMemo(
    () => CATEGORIES.find((c) => c.id === filters.categoryId),
    [filters.categoryId]
  );

  const activeSubcategory = useMemo(
    () => activeCategory?.subcategories.find((s) => s.id === filters.subcategoryId),
    [activeCategory, filters.subcategoryId]
  );

  const results = useMemo(() => filterAndSortProducts(PRODUCTS, filters), [filters]);
  const pageSize = isMobileViewport ? MOBILE_PAGE_SIZE : DESKTOP_PAGE_SIZE;

  useEffect(() => {
    setCurrentPage(1);
  }, [
    filters.categoryId,
    filters.subcategoryId,
    filters.brand,
    filters.query,
    filters.priceRange,
    filters.shipping,
    filters.promoOnly,
    filters.sort,
  ]);

  const pagination = useMemo(
    () => paginateItems(results, currentPage, pageSize),
    [results, currentPage, pageSize]
  );

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.min(Math.max(1, nextPage), pagination.totalPages);
    setCurrentPage(clamped);
    if (gridTopRef.current) {
      gridTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const resetFilters = () => {
    setFilters({
      categoryId: 'all',
      subcategoryId: 'all',
      brand: 'all',
      query: '',
      priceRange: 'all',
      shipping: 'all',
      promoOnly: false,
      sort: 'popular',
    });
  };

  const hasActiveFilter =
    filters.categoryId !== 'all' ||
    filters.subcategoryId !== 'all' ||
    filters.brand !== 'all' ||
    filters.query.trim() !== '' ||
    filters.priceRange !== 'all' ||
    filters.shipping !== 'all' ||
    filters.promoOnly;

  const resolvedTitle =
    pageTitle ||
    activeSubcategory?.name ||
    activeCategory?.name ||
    (filters.brand !== 'all' ? `Thương hiệu ${filters.brand}` : 'Tất cả sản phẩm');

  const filterPanel = (
    <div className="space-y-5">
      {/* Category Filter */}
      <div>
        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
          Danh mục sản phẩm
        </h3>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() =>
              setFilters((f) => ({ ...f, categoryId: 'all', subcategoryId: 'all' }))
            }
            className={`w-full text-left px-2.5 py-1.5 rounded-md text-[13px] font-medium transition-colors cursor-pointer ${
              filters.categoryId === 'all'
                ? 'bg-[#FFF1F1] text-[#DC0A0A] font-semibold'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            Tất cả danh mục ({PRODUCTS.length})
          </button>
          {CATEGORIES.map((cat) => {
            const selected = filters.categoryId === cat.id;
            return (
              <div key={cat.id}>
                <button
                  type="button"
                  onClick={() =>
                    setFilters((f) => ({
                      ...f,
                      categoryId: cat.id,
                      subcategoryId: 'all',
                    }))
                  }
                  className={`w-full text-left px-2.5 py-1.5 rounded-md text-[13px] font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#FFF1F1] text-[#DC0A0A] font-semibold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {cat.name}
                </button>
                {selected && (
                  <div className="ml-3 mt-1 pl-2 border-l border-slate-200 space-y-1">
                    {cat.subcategories.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() =>
                          setFilters((f) => ({ ...f, subcategoryId: sub.id }))
                        }
                        className={`w-full text-left px-2 py-1 rounded text-xs transition-colors cursor-pointer ${
                          filters.subcategoryId === sub.id
                            ? 'text-[#DC0A0A] font-bold bg-[#FFF1F1]'
                            : 'text-slate-600 hover:text-[#DC0A0A]'
                        }`}
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Brand Filter */}
      <div className="pt-4 border-t border-slate-200">
        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
          Thương hiệu
        </h3>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setFilters((f) => ({ ...f, brand: 'all' }))}
            className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
              filters.brand === 'all'
                ? 'bg-[#DC0A0A] text-white border-[#DC0A0A]'
                : 'bg-white text-slate-700 border-slate-200 hover:border-[#DC0A0A]'
            }`}
          >
            Tất cả
          </button>
          {PARTNER_BRANDS.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => setFilters((f) => ({ ...f, brand }))}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                filters.brand.toLowerCase() === brand.toLowerCase()
                  ? 'bg-[#DC0A0A] text-white border-[#DC0A0A]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#DC0A0A]'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="pt-4 border-t border-slate-200">
        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
          Khoảng giá
        </h3>
        <div className="space-y-1.5">
          {[
            { value: 'all', label: 'Tất cả mức giá' },
            { value: 'under-1m', label: 'Dưới 1 triệu đồng' },
            { value: '1m-5m', label: 'Từ 1 triệu – 5 triệu' },
            { value: '5m-15m', label: 'Từ 5 triệu – 15 triệu' },
            { value: 'over-15m', label: 'Trên 15 triệu đồng' },
            { value: 'contact', label: 'Sản phẩm báo giá dự án (Liên hệ)' },
          ].map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2 text-[13px] text-slate-700 cursor-pointer"
            >
              <input
                type="radio"
                name="priceRange"
                checked={filters.priceRange === opt.value}
                onChange={() =>
                  setFilters((f) => ({
                    ...f,
                    priceRange: opt.value as CatalogFilterState['priceRange'],
                  }))
                }
                className="accent-[#DC0A0A]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Shipping & Promo */}
      <div className="pt-4 border-t border-slate-200 space-y-2.5">
        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
          Tùy chọn nhanh
        </h3>
        <label className="flex items-center gap-2 text-[13px] text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.shipping === 'express'}
            onChange={(e) =>
              setFilters((f) => ({
                ...f,
                shipping: e.target.checked ? 'express' : 'all',
              }))
            }
            className="accent-[#DC0A0A] rounded"
          />
          <span>Chỉ hiện hàng giao hỏa tốc 2–3h</span>
        </label>

        <label className="flex items-center gap-2 text-[13px] text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.promoOnly}
            onChange={(e) =>
              setFilters((f) => ({ ...f, promoOnly: e.target.checked }))
            }
            className="accent-[#DC0A0A] rounded"
          />
          <span>Chỉ hiện sản phẩm đang giảm giá</span>
        </label>
      </div>

      {hasActiveFilter && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full py-2 px-3 rounded-md border border-slate-300 text-xs font-semibold text-slate-700 hover:border-[#DC0A0A] hover:text-[#DC0A0A] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Xóa toàn bộ bộ lọc</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-5 overflow-x-clip">
      {/* Breadcrumb */}
      <nav aria-label="Đường dẫn" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-4">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'home' })}
          className="hover:text-[#DC0A0A] cursor-pointer"
        >
          Trang chủ
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-semibold text-slate-800">{resolvedTitle}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block bg-white border border-slate-200 rounded-lg p-4 sticky top-24">
          <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-100">
            <SlidersHorizontal className="w-4 h-4 text-[#DC0A0A]" />
            <h2 className="text-sm font-extrabold text-slate-900">Bộ lọc sản phẩm</h2>
          </div>
          {filterPanel}
        </aside>

        {/* Main Product Grid Area */}
        <div ref={gridTopRef} className="min-w-0 scroll-mt-20">
          {/* Header & Sort Controls */}
          <div className="bg-white border border-slate-200 rounded-lg p-4 mb-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-xl font-extrabold text-slate-900">{resolvedTitle}</h1>
                <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                  Tìm thấy <strong className="text-slate-900">{results.length}</strong> sản phẩm chính hãng đầy đủ CO/CQ
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden px-3 py-2 rounded-md border border-slate-300 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5"
                >
                  <Filter className="w-3.5 h-3.5 text-[#DC0A0A]" />
                  <span>Bộ lọc</span>
                </button>

                <label htmlFor="catalog-sort" className="text-xs font-medium text-slate-500 whitespace-nowrap">
                  Sắp xếp:
                </label>
                <select
                  id="catalog-sort"
                  value={filters.sort}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, sort: e.target.value as SortOption }))
                  }
                  className="px-3 py-2 rounded-md border border-slate-300 text-xs font-semibold text-slate-800 bg-white focus:outline-none focus:border-[#DC0A0A] cursor-pointer"
                >
                  <option value="popular">Phổ biến nhất</option>
                  <option value="bestselling">Bán chạy nhất</option>
                  <option value="price-asc">Giá thấp đến cao</option>
                  <option value="price-desc">Giá cao đến thấp</option>
                  <option value="rating">Đánh giá cao nhất</option>
                </select>
              </div>
            </div>

            {/* Active Filter Summary */}
            {hasActiveFilter && (
              <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-500">Đang lọc:</span>
                {filters.query && (
                  <button
                    type="button"
                    onClick={() => setFilters((f) => ({ ...f, query: '' }))}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#FFF1F1] text-[#DC0A0A] font-semibold cursor-pointer"
                  >
                    Từ khóa: &ldquo;{filters.query}&rdquo; <X className="w-3 h-3" />
                  </button>
                )}
                {activeCategory && (
                  <button
                    type="button"
                    onClick={() =>
                      setFilters((f) => ({ ...f, categoryId: 'all', subcategoryId: 'all' }))
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#FFF1F1] text-[#DC0A0A] font-semibold cursor-pointer"
                  >
                    {activeCategory.name} <X className="w-3 h-3" />
                  </button>
                )}
                {filters.brand !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setFilters((f) => ({ ...f, brand: 'all' }))}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#FFF1F1] text-[#DC0A0A] font-semibold cursor-pointer"
                  >
                    Hãng: {filters.brand} <X className="w-3 h-3" />
                  </button>
                )}
                {filters.promoOnly && (
                  <button
                    type="button"
                    onClick={() => setFilters((f) => ({ ...f, promoOnly: false }))}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#FFF1F1] text-[#DC0A0A] font-semibold cursor-pointer"
                  >
                    Đang khuyến mại <X className="w-3 h-3" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-slate-500 hover:text-[#DC0A0A] underline ml-1 cursor-pointer"
                >
                  Đặt lại
                </button>
              </div>
            )}
          </div>

          {/* Mobile Quick Category Horizontal Selector */}
          <div className="sm:hidden flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-3">
            <button
              type="button"
              onClick={() =>
                setFilters((f) => ({ ...f, categoryId: 'all', subcategoryId: 'all' }))
              }
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                filters.categoryId === 'all'
                  ? 'bg-[#0B0F17] text-white border-[#0B0F17]'
                  : 'bg-white text-zinc-700 border-zinc-200'
              }`}
            >
              Tất cả ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => {
              const selected = filters.categoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    setFilters((f) => ({
                      ...f,
                      categoryId: cat.id,
                      subcategoryId: 'all',
                    }))
                  }
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#DC0A0A] text-white border-[#DC0A0A]'
                      : 'bg-white text-zinc-700 border-zinc-200'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Responsive Product Grid (2 cols x 5 rows on Mobile, 3-4 cols on Tablet/PC) + Pagination */}
          {results.length > 0 ? (
            <>
              <div
                data-testid="catalog-product-grid"
                className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-3.5"
              >
                {pagination.items.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isCompared={compareIds.includes(product.id)}
                    compactMobile
                    onSelect={(id) => onNavigate({ type: 'product', productId: id })}
                    onToggleCompare={onToggleCompare}
                    onAddToCart={onAddToCart}
                    onRequestQuote={onRequestQuote}
                    onQuickView={onQuickView}
                  />
                ))}
              </div>

              {/* Pagination Summary & Controls */}
              <nav
                aria-label="Phân trang danh mục sản phẩm"
                className="mt-6 bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <p className="text-xs text-slate-600 text-center sm:text-left tabular-nums">
                  Hiển thị{' '}
                  <strong className="text-slate-900">
                    {pagination.startIndex}–{pagination.endIndex}
                  </strong>{' '}
                  / <strong className="text-slate-900">{pagination.totalItems}</strong> sản phẩm ·
                  Trang{' '}
                  <strong className="text-[#DC0A0A]">
                    {pagination.currentPage}/{pagination.totalPages}
                  </strong>
                </p>

                {pagination.totalPages > 1 && (
                  <div className="flex items-center justify-center sm:justify-end gap-1.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() => handlePageChange(pagination.currentPage - 1)}
                      disabled={!pagination.hasPrev}
                      aria-label="Trang trước"
                      className="h-9 px-2.5 sm:px-3 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:border-[#DC0A0A] hover:text-[#DC0A0A] disabled:opacity-40 disabled:pointer-events-none inline-flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span className="hidden xs:inline sm:inline">Trước</span>
                    </button>

                    {Array.from({ length: pagination.totalPages }, (_, idx) => idx + 1).map(
                      (pageNum) => {
                        const isActive = pageNum === pagination.currentPage;
                        return (
                          <button
                            key={pageNum}
                            type="button"
                            onClick={() => handlePageChange(pageNum)}
                            aria-label={`Trang ${pageNum}`}
                            aria-current={isActive ? 'page' : undefined}
                            className={`min-w-[36px] h-9 px-2.5 rounded-lg text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                              isActive
                                ? 'hlt-brand-gradient text-white shadow-xs'
                                : 'bg-white border border-slate-300 text-slate-700 hover:border-[#DC0A0A] hover:text-[#DC0A0A]'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      }
                    )}

                    <button
                      type="button"
                      onClick={() => handlePageChange(pagination.currentPage + 1)}
                      disabled={!pagination.hasNext}
                      aria-label="Xem trang tiếp theo"
                      className="h-9 px-3 sm:px-3.5 rounded-lg bg-[#0B0C0E] hover:bg-[#DC0A0A] disabled:bg-slate-200 disabled:text-slate-400 disabled:pointer-events-none text-white text-xs font-bold inline-flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Trang tiếp theo</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </nav>
            </>
          ) : (
            <div className="bg-white border border-slate-200 rounded-lg p-10 text-center">
              <p className="text-base font-bold text-slate-800">
                Không tìm thấy sản phẩm phù hợp với điều kiện lọc
              </p>
              <p className="text-sm text-slate-500 mt-1">
                Vui lòng thử từ khóa khác hoặc gửi yêu cầu để kỹ sư Hulatech tra mã vật tư giúp bạn.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-md border border-slate-300 text-sm font-semibold text-slate-700 hover:border-[#DC0A0A] hover:text-[#DC0A0A] cursor-pointer"
                >
                  Xem tất cả sản phẩm
                </button>
                <button
                  type="button"
                  onClick={() => onRequestQuote(filters.query || resolvedTitle)}
                  className="px-4 py-2 rounded-md bg-[#DC0A0A] hover:bg-[#8F0007] text-white text-sm font-semibold cursor-pointer"
                >
                  Yêu cầu báo giá mã hàng
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative z-10 w-[300px] max-w-[85vw] bg-white h-full overflow-y-auto p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
              <h2 className="text-base font-bold text-slate-900">Bộ lọc sản phẩm</h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Đóng bộ lọc"
                className="p-1.5 text-slate-500 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterPanel}
          </div>
        </div>
      )}
    </div>
  );
};
