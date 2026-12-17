import React, { useState } from 'react';
import { ChevronDown, FileText, HelpCircle, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';
import { ENTERPRISE_FAQS } from '../data/croData';

interface EnterpriseFaqSectionProps {
  onOpenQuote: () => void;
}

export const EnterpriseFaqSection: React.FC<EnterpriseFaqSectionProps> = ({ onOpenQuote }) => {
  const [openId, setOpenId] = useState<string>(ENTERPRISE_FAQS[0]?.id || '');

  return (
    <section
      aria-label="Câu hỏi thường gặp khi đặt hàng dự án"
      className="max-w-[1280px] mx-auto px-4 lg:px-6 py-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left 4 Columns: Editorial Heading + Direct Engineer CTA */}
        <div className="lg:col-span-4 space-y-4">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wide text-[#DC0A0A] mb-1.5 inline-flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Giải đáp mua hàng B2B &amp; Dự án</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B0C0E] tracking-tight text-balance">
              Câu hỏi thường gặp
            </h2>
            <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
              Thông tin minh bạch về chứng từ CO/CQ, chiết khấu số lượng, giao hàng hỏa tốc và bảo
              hành thiết bị hạ tầng mạng tại Hulatech Thịnh Phát.
            </p>
          </div>

          <div className="bg-[#0B0C0E] hlt-tech-grid text-white rounded-2xl p-5 border-t-[3px] border-t-[#DC0A0A] border-x border-b border-zinc-800 space-y-3.5 shadow-md">
            <div>
              <div className="text-xs font-bold text-[#FF4D4D]">Cần tư vấn kỹ thuật trực tiếp?</div>
              <div className="font-display text-base font-bold mt-0.5">
                Đội ngũ kỹ sư Hulatech phản hồi trong 15 phút
              </div>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5">
              <button
                type="button"
                onClick={onOpenQuote}
                className="flex-1 py-2.5 px-4 rounded-xl hlt-brand-gradient text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-all shadow-sm shadow-red-600/25 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Gửi danh mục vật tư báo giá</span>
              </button>
              <a
                href={`tel:${COMPANY_INFO.hotlineRaw}`}
                className="flex-1 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#FF4D4D]" />
                <span>Hotline: {COMPANY_INFO.hotline}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right 8 Columns: Accessible Accordion matching FAQPage JSON-LD */}
        <div className="lg:col-span-8 bg-white border border-[#E2E5EB] rounded-2xl divide-y divide-[#ECEEF2] shadow-xs overflow-hidden">
          {ENTERPRISE_FAQS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId((cur) => (cur === item.id ? '' : item.id))}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F8F9FB] transition-colors cursor-pointer"
                  >
                    <span className={`text-sm sm:text-[15px] font-bold leading-snug ${isOpen ? 'text-[#DC0A0A]' : 'text-[#0B0C0E]'}`}>
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#DC0A0A]' : ''
                      }`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 pb-4 text-sm text-zinc-600 leading-relaxed bg-[#F8F9FB]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
