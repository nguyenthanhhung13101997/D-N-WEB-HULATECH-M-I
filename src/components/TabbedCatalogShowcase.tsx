import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import type { AppView, Product, SortOption } from '../types/store';
import { filterAndSortProducts } from '../utils/storeLogic';
import { ProductCard } from './ProductCard';

interface TabbedCatalogShowcaseProps {
  compareIds: string[];
  onNavigate: (view: AppView) => void;
  onToggleCompare: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onRequestQuote: (productName: string) => void;
  onQuickView: (product: Product) => void;
}

interface ShowcaseTabMeta {
  id: string;
  label: string;
  categoryId?: string;
}

const SHOWCASE_TABS: ShowcaseTabMeta[] = [
  { id: 'bestseller', label: 'Bán chạy nhất' },
  { id: 'cap-cac-loai', label: 'Dây & Cáp mạng', categoryId: 'cap-cac-loai' },
  { id: 'tu-rack', label: 'Tủ Rack - Tủ Mạng', categoryId: 'tu-rack' },
  { id: 'thiet-bi-mang', label: 'Thiết bị mạng', categoryId: 'thiet-bi-mang' },
  { id: 'optical', label: 'Quang & ODF', categoryId: 'thiet-bi-quang' },
  { id: 'cctv-ups', label: 'Camera & UPS', categoryId: 'camera-cctv' },
];

function getShowcaseProducts(tabId: string, sort: SortOption, limit: number): Product[] {
  let subset: Product[];
  if (tabId === 'bestseller') {
    subset = PRODUCTS.filter((p) => p.isBestSeller || p.soldCount >= 2500);
  } else if (tabId === 'optical') {
    subset = PRODUCTS.filter(
      (p) => p.categoryId === 'thiet-bi-quang' || p.categoryId === 'phu-kien-quang'
    );
  } else if (tabId === 'cctv-ups') {
    subset = PRODUCTS.filter(
      (p) =>
        p.categoryId === 'camera-cctv' ||
        p.categoryId === 'bo-luu-dien-ups' ||
        p.categoryId === 'phu-kien-mang' ||
        p.categoryId === 'ong-luon-day'
    );
  } else {
    subset = PRODUCTS.filter((p) => p.categoryId === tabId);
  }

  return filterAndSortProducts(subset, {
    categoryId: 'all',
    subcategoryId: 'all',
    brand: 'all',
    query: '',
    priceRange: 'all',
    shipping: 'all',
    promoOnly: false,
    sort,
  }).slice(0, limit);
}

export const TabbedCatalogShowcase: React.FC<TabbedCatalogShowcaseProps> = ({
  compareIds,
  onNavigate,
  onToggleCompare,
  onAddToCart,
  onRequestQuote,
  onQuickView,
}) => {
  const [activeTab, setActiveTab] = useState('bestseller');
  const [sort, setSort] = useState<SortOption>('popular');

  const visibleProducts = useMemo(
    () => getShowcaseProducts(activeTab, sort, 8),
    [activeTab, sort]
  );

  const mobileCategoryShelves = useMemo(
    () =>
      SHOWCASE_TABS.map((tab) => ({
        ...tab,
        items: getShowcaseProducts(tab.id, sort, 8),
      })).filter((shelf) => shelf.items.length > 0),
    [sort]
  );

  const currentTabMeta = SHOWCASE_TABS.find((t) => t.id === activeTab);

  return (
    <section
      aria-label="Danh mục thiết bị nổi bật"
      className="max-w-[1280px] mx-auto px-4 lg:px-6 pt-10 md:pt-12 pb-6 overflow-x-clip"
    >
      {/* Clean Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5 md:mb-6">
        <div>
          <div className="text-xs font-bold text-[#D7150E] mb-1">
            Kho hàng sẵn có · Giá cập nhật mỗi ngày
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight">
            Thiết bị hạ tầng bán chạy nhất
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <label htmlFor="home-sort-select" className="sr-only">
            Sắp xếp sản phẩm
          </label>
          <select
            id="home-sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="h-9 px-3 rounded-lg border border-zinc-200 bg-white text-xs font-semibold text-zinc-700 focus:outline-none focus:border-[#D7150E] cursor-pointer"
          >
            <option value="popular">Sắp xếp: Nổi bật</option>
            <option value="bestselling">Bán chạy nhất</option>
            <option value="price-asc">Giá thấp → cao</option>
            <option value="price-desc">Giá cao → thấp</option>
          </select>

          <button
            type="button"
            onClick={() =>
              onNavigate(
                currentTabMeta?.categoryId
                  ? { type: 'catalog', categoryId: currentTabMeta.categoryId }
                  : { type: 'catalog', title: 'Tất cả sản phẩm' }
              )
            }
            className="h-9 px-4 rounded-lg border border-zinc-300 bg-white hover:border-[#D7150E] hover:text-[#D7150E] text-xs font-bold text-zinc-800 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Xem tất cả ({PRODUCTS.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* MOBILE VIEW (< md): Horizontal swipeable product rows grouped by category */}
      <div className="md:hidden space-y-7">
        {/* Quick Category Jump Anchors */}
        <nav
          aria-label="Chuyển nhanh danh mục trên di động"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1"
        >
          {mobileCategoryShelves.map((shelf) => (
            <a
              key={shelf.id}
              href={`#mobile-shelf-${shelf.id}`}
              className="px-3 py-1.5 rounded-lg bg-white border border-zinc-200 text-xs font-semibold text-zinc-700 hover:border-[#D7150E] hover:text-[#D7150E] whitespace-nowrap shrink-0"
            >
              {shelf.label}
            </a>
          ))}
        </nav>

        {mobileCategoryShelves.map((shelf) => (
          <div
            key={shelf.id}
            id={`mobile-shelf-${shelf.id}`}
            aria-label={`Danh mục ${shelf.label}`}
            className="scroll-mt-20"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-1 h-4 rounded-full bg-[#D7150E] shrink-0" aria-hidden="true" />
                <h3 className="font-display text-base font-extrabold text-zinc-950 truncate">
                  {shelf.label}
                </h3>
                <span className="text-[11px] font-semibold text-zinc-400 tabular-nums shrink-0">
                  ({shelf.items.length})
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  onNavigate(
                    shelf.categoryId
                      ? { type: 'catalog', categoryId: shelf.categoryId }
                      : { type: 'catalog', title: shelf.label }
                  )
                }
                className="text-xs font-bold text-[#D7150E] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Xem thêm</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex flex-row gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 pb-2">
              {shelf.items.map((product) => (
                <div
                  key={`${shelf.id}-${product.id}`}
                  className="w-[74vw] max-w-[268px] shrink-0 snap-start"
                >
                  <ProductCard
                    product={product}
                    isCompared={compareIds.includes(product.id)}
                    onSelect={(id) => onNavigate({ type: 'product', productId: id })}
                    onToggleCompare={onToggleCompare}
                    onAddToCart={onAddToCart}
                    onRequestQuote={onRequestQuote}
                    onQuickView={onQuickView}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* DESKTOP / TABLET VIEW (>= md): Interactive Category Tabs + Crisp 4-Column Grid */}
      <div className="hidden md:block">
        <div
          role="tablist"
          aria-label="Lọc nhanh theo nhóm sản phẩm"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-6 border-b border-zinc-200"
        >
          {SHOWCASE_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#0B0F17] text-white shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isCompared={compareIds.includes(product.id)}
              onSelect={(id) => onNavigate({ type: 'product', productId: id })}
              onToggleCompare={onToggleCompare}
              onAddToCart={onAddToCart}
              onRequestQuote={onRequestQuote}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
