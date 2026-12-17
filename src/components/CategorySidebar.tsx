import React, { useState } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  Cable,
  Camera,
  ChevronRight,
  Cpu,
  Layers,
  Network,
  Plug,
  Radio,
  Server,
  Volume2,
} from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import type { Category } from '../types/store';

export function getCategoryIcon(iconKey: string, className = 'w-4 h-4') {
  switch (iconKey) {
    case 'cable':
      return <Cable className={className} />;
    case 'server':
      return <Server className={className} />;
    case 'network':
      return <Network className={className} />;
    case 'plug':
      return <Plug className={className} />;
    case 'radio':
      return <Radio className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
    case 'camera':
      return <Camera className={className} />;
    case 'battery':
      return <BatteryCharging className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'speaker':
    default:
      return <Volume2 className={className} />;
  }
}

interface CategorySidebarProps {
  onSelectCategory: (categoryId: string, subcategoryId?: string, brand?: string) => void;
  onViewAll: () => void;
  className?: string;
}

export const CategorySidebar: React.FC<CategorySidebarProps> = ({
  onSelectCategory,
  onViewAll,
  className = '',
}) => {
  const [hoveredCat, setHoveredCat] = useState<Category | null>(null);

  return (
    <div
      className={`relative bg-white border border-slate-200 rounded-lg shadow-sm ${className}`}
      onMouseLeave={() => setHoveredCat(null)}
    >
      <nav aria-label="Danh mục sản phẩm" className="flex flex-col divide-y divide-slate-100">
        {CATEGORIES.map((cat) => {
          const isActive = hoveredCat?.id === cat.id;
          return (
            <div
              key={cat.id}
              onMouseEnter={() => setHoveredCat(cat)}
              className="relative"
            >
              <button
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left text-[13.5px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#FFF1F1] text-[#DC0A0A]'
                    : 'text-slate-700 hover:bg-[#FFF1F1] hover:text-[#DC0A0A]'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`shrink-0 ${
                      isActive ? 'text-[#DC0A0A]' : 'text-slate-400'
                    }`}
                  >
                    {getCategoryIcon(cat.iconKey, 'w-4 h-4')}
                  </span>
                  <span className="truncate">{cat.name}</span>
                </span>
                <ChevronRight
                  className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                    isActive ? 'text-[#DC0A0A] translate-x-0.5' : 'text-slate-400'
                  }`}
                />
              </button>
            </div>
          );
        })}

        <button
          type="button"
          onClick={onViewAll}
          className="w-full flex items-center justify-between px-3.5 py-2.5 text-[13.5px] font-semibold text-[#DC0A0A] hover:bg-[#FFF1F1] transition-colors rounded-b-lg cursor-pointer"
        >
          <span>Xem tất cả sản phẩm</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </nav>

      {/* Multi-column Mega Menu Flyout (Desktop) */}
      {hoveredCat && (
        <div
          className="hidden lg:block absolute left-full top-0 z-40 pl-2 w-[540px]"
          onMouseEnter={() => setHoveredCat(hoveredCat)}
        >
          <div className="bg-white border border-slate-200 rounded-lg shadow-xl p-5 min-h-[380px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                <div className="flex items-center gap-2 text-[#DC0A0A]">
                  {getCategoryIcon(hoveredCat.iconKey, 'w-5 h-5')}
                  <h3 className="text-base font-bold text-slate-900">{hoveredCat.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(hoveredCat.id);
                    setHoveredCat(null);
                  }}
                  className="text-xs font-semibold text-[#DC0A0A] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Xem toàn bộ <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-xs font-semibold text-slate-400 mb-2.5">
                    Nhóm sản phẩm phổ biến
                  </div>
                  <ul className="space-y-2">
                    {hoveredCat.subcategories.map((sub) => (
                      <li key={sub.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectCategory(hoveredCat.id, sub.id);
                            setHoveredCat(null);
                          }}
                          className="text-sm text-slate-700 hover:text-[#DC0A0A] font-medium text-left transition-colors cursor-pointer"
                        >
                          {sub.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-xs font-semibold text-slate-400 mb-2.5">
                    Thương hiệu phân phối
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {hoveredCat.featuredBrands.map((brand) => (
                      <button
                        key={brand}
                        type="button"
                        onClick={() => {
                          onSelectCategory(hoveredCat.id, undefined, brand);
                          setHoveredCat(null);
                        }}
                        className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-md hover:border-[#DC0A0A] hover:text-[#DC0A0A] hover:bg-[#FFF1F1] transition-colors cursor-pointer"
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Đầy đủ chứng chỉ CO/CQ, xuất hóa đơn VAT dự án</span>
              <span className="font-semibold text-[#DC0A0A]">Giao hỏa tốc 2-3h Hà Nội</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
