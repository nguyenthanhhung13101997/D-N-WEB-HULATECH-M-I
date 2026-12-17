import React, { useMemo } from 'react';
import {
  BatteryCharging,
  Cable,
  Camera,
  Cpu,
  Layers,
  Network,
  Plug,
  Radio,
  Server,
  Speaker,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import type { AppView } from '../types/store';

interface CategoryQuickStripProps {
  onNavigate: (view: AppView) => void;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  cable: Cable,
  server: Server,
  network: Network,
  plug: Plug,
  radio: Radio,
  cpu: Cpu,
  camera: Camera,
  battery: BatteryCharging,
  layers: Layers,
  speaker: Speaker,
};

export const CategoryQuickStrip: React.FC<CategoryQuickStripProps> = ({ onNavigate }) => {
  const featuredCategories = useMemo(() => {
    const countMap = new Map<string, number>();
    for (const p of PRODUCTS) {
      countMap.set(p.categoryId, (countMap.get(p.categoryId) || 0) + 1);
    }
    return CATEGORIES.slice(0, 8).map((cat) => ({
      ...cat,
      productCount: countMap.get(cat.id) || 0,
    }));
  }, []);

  return (
    <section
      aria-label="Khám phá nhanh danh mục thiết bị"
      className="bg-white border-b border-zinc-200/80"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-4 md:py-5">
        <nav
          aria-label="Danh mục ngành hàng chính"
          className="flex gap-2.5 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 pb-1 lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-8 lg:gap-3"
        >
          {featuredCategories.map((cat) => {
            const Icon = ICON_MAP[cat.iconKey] || Layers;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onNavigate({ type: 'catalog', categoryId: cat.id })}
                className="group min-w-[116px] sm:min-w-[128px] lg:min-w-0 shrink-0 snap-start flex flex-col items-center text-center p-3 rounded-xl bg-zinc-50/90 hover:bg-[#FEF2F2] border border-zinc-200/80 hover:border-[#D7150E]/40 transition-all cursor-pointer"
              >
                <span className="w-10 h-10 rounded-lg bg-white border border-zinc-200/90 group-hover:border-[#D7150E]/30 group-hover:bg-[#D7150E] text-zinc-700 group-hover:text-white flex items-center justify-center shadow-2xs transition-colors">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="mt-2 text-xs font-bold text-zinc-900 group-hover:text-[#D7150E] leading-tight line-clamp-1 transition-colors">
                  {cat.shortName}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-zinc-500 tabular-nums">
                  {cat.productCount} mã sẵn kho
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </section>
  );
};
