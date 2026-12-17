import React from 'react';
import { ArrowRight, Building2, CheckCircle2, FileText, Quote } from 'lucide-react';
import { CUSTOMER_TESTIMONIALS } from '../data/croData';

interface EnterpriseProofSectionProps {
  onOpenCompanyProfile: () => void;
  onOpenQuote: () => void;
}

export const EnterpriseProofSection: React.FC<EnterpriseProofSectionProps> = ({
  onOpenCompanyProfile,
  onOpenQuote,
}) => {
  return (
    <section
      aria-label="Đánh giá từ nhà thầu và doanh nghiệp"
      className="max-w-[1280px] mx-auto px-4 lg:px-6 py-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
        <div className="max-w-2xl">
          <div className="text-xs font-extrabold uppercase tracking-wide text-[#DC0A0A] mb-1">
            Đối tác tin cậy của 1.800+ nhà thầu cơ điện &amp; doanh nghiệp
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B0C0E] tracking-tight text-balance">
            Hiệu quả thực tế tại các công trình trọng điểm
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCompanyProfile}
            className="px-4 py-2.5 rounded-lg bg-white border border-[#0B0C0E]/20 hover:border-[#DC0A0A] hover:text-[#DC0A0A] hover:bg-[#FFF5F5] text-xs font-bold text-[#0B0C0E] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#DC0A0A]" />
            <span>Xem Hồ sơ năng lực</span>
          </button>
          <button
            type="button"
            onClick={onOpenQuote}
            className="px-4 py-2.5 rounded-lg hlt-brand-gradient text-white text-xs font-bold inline-flex items-center gap-1.5 transition-all shadow-sm shadow-red-600/20 whitespace-nowrap cursor-pointer"
          >
            <span>Đăng ký giá đại lý</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-5">
        {CUSTOMER_TESTIMONIALS.map((item) => (
          <article
            key={item.id}
            className="w-[82vw] max-w-[330px] md:w-auto md:max-w-none shrink-0 snap-start bg-white border border-[#E2E5EB] hover:border-[#DC0A0A]/35 rounded-2xl p-5 lg:p-6 flex flex-col justify-between gap-5 shadow-2xs transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Quote className="w-6 h-6 text-[#DC0A0A]/35 shrink-0" />
                <span className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1 text-right">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  {item.outcomeMetric}
                </span>
              </div>
              <p className="text-sm text-zinc-700 leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
            </div>

            <div className="pt-4 border-t border-zinc-100 space-y-1">
              <div className="text-sm font-bold text-[#0B0C0E]">{item.authorName}</div>
              <div className="text-xs text-zinc-600">
                {item.role} · <strong className="text-[#0B0C0E]">{item.company}</strong>
              </div>
              <div className="text-[11px] text-zinc-500 flex items-center gap-1.5 pt-0.5">
                <Building2 className="w-3.5 h-3.5 text-[#DC0A0A]/70 shrink-0" />
                <span>{item.projectScale}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
