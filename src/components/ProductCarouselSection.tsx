import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '../types/store';
import { ProductCard } from './ProductCard';
import { SectionHeader } from './SectionHeader';

interface ProductCarouselSectionProps {
  title: string;
  products: Product[];
  compareIds: string[];
  onSelectProduct: (productId: string) => void;
  onToggleCompare: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onRequestQuote: (productName: string) => void;
  onViewAll: () => void;
}

export const ProductCarouselSection: React.FC<ProductCarouselSectionProps> = ({
  title,
  products,
  compareIds,
  onSelectProduct,
  onToggleCompare,
  onAddToCart,
  onRequestQuote,
  onViewAll,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (dir: -1 | 1) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir * 520,
      behavior: 'smooth',
    });
  };

  return (
    <section className="max-w-[1280px] mx-auto px-4 lg:px-6 mb-8">
      <div className="bg-white border border-slate-200 rounded-lg shadow-xs overflow-hidden">
        <SectionHeader title={title} />

        <div className="relative px-4 pb-4">
          {/* Carousel Track (5 visible on XL desktop matching VTX) */}
          <div
            ref={scrollRef}
            className="grid grid-flow-col auto-cols-[78%] sm:auto-cols-[44%] md:auto-cols-[31%] lg:auto-cols-[23.8%] xl:auto-cols-[19.1%] gap-3.5 overflow-x-auto no-scrollbar scroll-smooth pb-1"
          >
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isCompared={compareIds.includes(product.id)}
                onSelect={onSelectProduct}
                onToggleCompare={onToggleCompare}
                onAddToCart={onAddToCart}
                onRequestQuote={onRequestQuote}
              />
            ))}
          </div>

          {products.length > 4 && (
            <>
              <button
                type="button"
                onClick={() => scrollByAmount(-1)}
                aria-label={`Xem sản phẩm trước trong mục ${title}`}
                className="hidden md:flex absolute left-1.5 top-[88px] z-10 w-9 h-9 rounded-full bg-white/95 border border-slate-200 shadow-md text-slate-600 hover:text-[#D7150E] hover:border-[#D7150E] items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount(1)}
                aria-label={`Xem sản phẩm tiếp theo trong mục ${title}`}
                className="hidden md:flex absolute right-1.5 top-[88px] z-10 w-9 h-9 rounded-full bg-white/95 border border-slate-200 shadow-md text-slate-600 hover:text-[#D7150E] hover:border-[#D7150E] items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Centered "Xem tất cả sản phẩm »" CTA bar matching VTX */}
        <div className="border-t border-slate-100 py-3.5 flex justify-center bg-slate-50/60">
          <button
            type="button"
            onClick={onViewAll}
            className="px-6 py-2 rounded-md bg-[#D7150E] hover:bg-[#950C07] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            Xem tất cả sản phẩm »
          </button>
        </div>
      </div>
    </section>
  );
};
