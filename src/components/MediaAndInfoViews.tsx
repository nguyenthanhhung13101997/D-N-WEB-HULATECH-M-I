import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  CreditCard,
  Mail,
  MapPin,
  Phone,
  Play,
  ShieldCheck,
  X,
} from 'lucide-react';
import { ARTICLES, COMPANY_INFO, CONSULTANTS, PARTNER_BRANDS, PRODUCTS, VIDEOS } from '../data/catalog';
import type { AppView, Article, VideoItem } from '../types/store';
import { formatVnd, searchArticles, validateEmail, validateVietnamesePhone } from '../utils/storeLogic';
import { ASSET_IMAGES, ProductVisual } from './BrandVisuals';

/* -------------------- HOMEPAGE MEDIA BLOCK (Tin tức + Video mới nhất) -------------------- */
interface HomeMediaSectionsProps {
  onNavigate: (view: AppView) => void;
  onPlayVideo: (video: VideoItem) => void;
}

export const HomeMediaSections: React.FC<HomeMediaSectionsProps> = ({
  onNavigate,
  onPlayVideo,
}) => {
  return (
    <div className="max-w-[1280px] mx-auto px-4 lg:px-6 space-y-8 mb-12">
      {/* Tin tức trong ngày */}
      <section className="bg-white border border-zinc-200 rounded-2xl p-5 lg:p-6 shadow-xs overflow-hidden">
        <div className="flex items-center justify-between gap-4 pb-3.5 mb-5 border-b border-zinc-200">
          <div>
            <div className="text-[11px] font-bold text-[#D7150E] mb-0.5">Kiến thức hạ tầng &amp; ELV</div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-zinc-950">
              Tin tức &amp; Tư vấn kỹ thuật
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'news' })}
            className="text-xs sm:text-sm font-semibold text-[#D7150E] hover:text-[#950C07] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <span>Tất cả tin tức</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-5 px-5 pb-1 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
          {ARTICLES.slice(0, 4).map((art) => (
            <article
              key={art.id}
              className="group w-[76vw] max-w-[275px] sm:w-auto sm:max-w-none shrink-0 snap-start flex flex-col"
            >
              <button
                type="button"
                onClick={() => onNavigate({ type: 'news', articleId: art.id })}
                className="aspect-[16/10] rounded-xl overflow-hidden border border-zinc-200 bg-zinc-50 mb-3 cursor-pointer"
              >
                <ProductVisual
                  variant={art.coverVariant}
                  alt={art.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </button>
              <div className="text-[11px] text-zinc-500 mb-1">
                <span className="font-semibold text-zinc-700">{art.category}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <time>{art.date}</time>
              </div>
              <h3 className="text-sm font-bold text-zinc-900 leading-snug line-clamp-2 group-hover:text-[#D7150E] transition-colors">
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'news', articleId: art.id })}
                  className="text-left cursor-pointer"
                >
                  {art.title}
                </button>
              </h3>
              <p className="mt-1.5 text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                {art.excerpt}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Video mới nhất */}
      <section className="bg-white border border-zinc-200 rounded-2xl p-5 lg:p-6 shadow-xs overflow-hidden">
        <div className="flex items-center justify-between gap-4 pb-3.5 mb-5 border-b border-zinc-200">
          <div>
            <div className="text-[11px] font-bold text-[#D7150E] mb-0.5">Đánh giá thực tế tại kho</div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-zinc-950">
              Video Review mới nhất
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'videos' })}
            className="text-xs sm:text-sm font-semibold text-[#D7150E] hover:text-[#950C07] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <span>Tất cả video</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-5 px-5 pb-1 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
          {VIDEOS.map((vid) => (
            <article
              key={vid.id}
              className="group w-[76vw] max-w-[275px] sm:w-auto sm:max-w-none shrink-0 snap-start"
            >
              <button
                type="button"
                onClick={() => onPlayVideo(vid)}
                className="w-full text-left cursor-pointer"
              >
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-zinc-900 border border-zinc-200 mb-2.5">
                  <ProductVisual
                    variant={vid.coverVariant}
                    alt={vid.title}
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-[#D7150E]/90 group-hover:bg-[#D7150E] text-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </span>
                  </div>
                  <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[11px] font-semibold text-white">
                    <span>{vid.platform}</span>
                    <span className="font-mono-tech bg-black/60 px-1.5 py-0.5 rounded">
                      {vid.duration}
                    </span>
                  </div>
                </div>
                <h3 className="text-sm font-bold text-zinc-900 leading-snug line-clamp-2 group-hover:text-[#D7150E] transition-colors">
                  {vid.title}
                </h3>
                <div className="mt-1 text-[11px] text-zinc-500">
                  {vid.date} · {vid.views} lượt xem
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Partner Brand Strip */}
      <section className="bg-white border border-zinc-200 rounded-2xl p-5 lg:p-6 shadow-xs">
        <h2 className="text-center font-display text-xs sm:text-sm font-extrabold text-zinc-900 uppercase tracking-wider mb-4">
          Phân phối chính hãng sản phẩm của các thương hiệu hàng đầu
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
          {PARTNER_BRANDS.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => onNavigate({ type: 'catalog', brand })}
              className="py-3 px-2 rounded-xl border border-zinc-200 bg-zinc-50 hover:bg-[#FEF2F2] hover:border-[#D7150E] text-center text-xs font-extrabold tracking-wide text-zinc-700 hover:text-[#D7150E] transition-colors cursor-pointer"
            >
              {brand}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

/* -------------------- VIDEO PLAYER MODAL -------------------- */
export const VideoPlayerModal: React.FC<{
  video: VideoItem | null;
  onClose: () => void;
  onSelectProduct: (productId: string) => void;
}> = ({ video, onClose, onSelectProduct }) => {
  if (!video) return null;
  const linkedProduct = PRODUCTS.find((p) => p.id === video.productId);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 bg-slate-950 text-white flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[11px] text-red-300 font-semibold">
              {video.platform} · {video.duration} · {video.views} lượt xem
            </div>
            <h2 className="text-sm font-bold truncate">{video.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng video"
            className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative aspect-video bg-slate-900 flex items-center justify-center overflow-hidden">
          <ProductVisual
            variant={video.coverVariant}
            alt={video.title}
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20 flex flex-col justify-end p-6 text-white">
            <div className="text-xs font-semibold text-red-300 mb-1">
              Nội dung đánh giá thực tế tại kho Hulatech
            </div>
            <p className="text-sm text-slate-100 leading-relaxed">{video.summary}</p>
            <ul className="mt-3 space-y-1 text-xs text-slate-200">
              {video.highlights.map((h) => (
                <li key={h}>• {h}</li>
              ))}
            </ul>
          </div>
        </div>

        {linkedProduct && (
          <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] text-slate-500">Sản phẩm trong video</div>
              <div className="text-sm font-bold text-slate-900 truncate">{linkedProduct.name}</div>
              <div className="text-xs font-extrabold text-[#D7150E] tabular-nums">
                {formatVnd(linkedProduct.price)}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onSelectProduct(linkedProduct.id);
              }}
              className="px-4 py-2 rounded-lg bg-[#D7150E] hover:bg-[#950C07] text-white text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              Xem chi tiết sản phẩm →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* -------------------- NEWS & ARTICLE READER VIEW -------------------- */
export const NewsView: React.FC<{
  articleId?: string;
  searchQuery?: string;
  onNavigate: (view: AppView) => void;
}> = ({ articleId, searchQuery, onNavigate }) => {
  const activeArticle: Article | undefined = articleId
    ? ARTICLES.find((a) => a.id === articleId)
    : undefined;

  const filtered = searchArticles(ARTICLES, searchQuery || '');

  if (activeArticle) {
    return (
      <div className="max-w-[920px] mx-auto px-4 py-6">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'news' })}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D7150E] hover:underline mb-4 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại danh sách tin tức
        </button>

        <article className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-xs">
          <div className="text-xs text-slate-500 mb-2">
            <span className="font-semibold text-[#D7150E]">{activeArticle.category}</span>
            <span className="mx-2">·</span>
            <span>{activeArticle.author}</span>
            <span className="mx-2">·</span>
            <time>{activeArticle.date}</time>
            <span className="mx-2">·</span>
            <span>{activeArticle.readTime}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight text-balance">
            {activeArticle.title}
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">{activeArticle.excerpt}</p>

          <div className="my-6 aspect-[16/9] rounded-lg overflow-hidden border border-slate-200 bg-slate-50">
            <ProductVisual
              variant={activeArticle.coverVariant}
              alt={activeArticle.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-6">
            {activeArticle.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-lg font-extrabold text-slate-900 mb-2">{sec.heading}</h2>
                <p className="text-[15px] text-slate-700 leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-6">
      <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
        <button type="button" onClick={() => onNavigate({ type: 'home' })} className="hover:text-[#D7150E] cursor-pointer">
          Trang chủ
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-semibold text-slate-800">Tin tức &amp; Kiến thức kỹ thuật</span>
      </nav>

      <div className="bg-white border border-slate-200 rounded-lg p-6">
        <h1 className="text-2xl font-extrabold text-slate-900 mb-1">
          Tin tức công nghệ &amp; Cẩm nang hạ tầng mạng
        </h1>
        {searchQuery && (
          <p className="text-xs text-slate-500 mb-4">
            Kết quả bài viết cho từ khóa: <strong>&ldquo;{searchQuery}&rdquo;</strong> ({filtered.length} bài)
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-5">
          {filtered.map((art) => (
            <article
              key={art.id}
              className="border border-slate-200 rounded-lg overflow-hidden hover:border-[#D7150E]/60 transition-colors flex flex-col"
            >
              <button
                type="button"
                onClick={() => onNavigate({ type: 'news', articleId: art.id })}
                className="aspect-[16/10] bg-slate-50 overflow-hidden cursor-pointer"
              >
                <ProductVisual
                  variant={art.coverVariant}
                  alt={art.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </button>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] text-slate-500 mb-1.5">
                    <span className="font-semibold text-[#D7150E]">{art.category}</span> · {art.date} · {art.readTime}
                  </div>
                  <h2 className="text-base font-bold text-slate-900 leading-snug mb-2">
                    <button
                      type="button"
                      onClick={() => onNavigate({ type: 'news', articleId: art.id })}
                      className="text-left hover:text-[#D7150E] cursor-pointer"
                    >
                      {art.title}
                    </button>
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{art.excerpt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'news', articleId: art.id })}
                  className="mt-4 text-xs font-bold text-[#D7150E] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Đọc chi tiết <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------- VIDEOS GALLERY VIEW -------------------- */
export const VideosView: React.FC<{
  onNavigate: (view: AppView) => void;
  onPlayVideo: (video: VideoItem) => void;
}> = ({ onNavigate, onPlayVideo }) => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-6">
    <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
      <button type="button" onClick={() => onNavigate({ type: 'home' })} className="hover:text-[#D7150E] cursor-pointer">
        Trang chủ
      </button>
      <ChevronRight className="w-3.5 h-3.5" />
      <span className="font-semibold text-slate-800">Video Review thiết bị</span>
    </nav>
    <div className="bg-white border border-slate-200 rounded-lg p-6">
      <h1 className="text-2xl font-extrabold text-slate-900">Video Review &amp; Đập hộp thiết bị thực tế</h1>
      <p className="text-sm text-slate-500 mt-1">
        Trải nghiệm cận cảnh cáp mạng, tủ rack, hộp phối quang ODF và thiết bị chuyển mạch tại kho Hulatech.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {VIDEOS.map((vid) => (
          <div key={vid.id} className="border border-slate-200 rounded-lg overflow-hidden hover:border-[#D7150E]/60 transition-colors">
            <button type="button" onClick={() => onPlayVideo(vid)} className="w-full text-left group cursor-pointer">
              <div className="relative aspect-video bg-slate-900">
                <ProductVisual variant={vid.coverVariant} alt={vid.title} className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-[#D7150E] text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-white ml-0.5" />
                  </span>
                </div>
                <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/70 text-white text-xs font-mono-tech">
                  {vid.duration}
                </span>
              </div>
              <div className="p-4">
                <div className="text-xs text-slate-500 mb-1">
                  {vid.platform} · {vid.date} · {vid.views} lượt xem
                </div>
                <h2 className="text-base font-bold text-slate-900 group-hover:text-[#D7150E]">{vid.title}</h2>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{vid.summary}</p>
              </div>
            </button>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* -------------------- ABOUT, PAYMENT & CONTACT VIEWS -------------------- */
export const AboutView: React.FC<{
  onNavigate: (view: AppView) => void;
  onOpenQuote: () => void;
}> = ({ onNavigate, onOpenQuote }) => (
  <div className="max-w-[1120px] mx-auto px-4 lg:px-6 py-6 space-y-6">
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
        <div className="p-6 sm:p-8 flex flex-col justify-center">
          <div className="text-xs font-bold text-[#D7150E] uppercase tracking-wider mb-2">
            Về chúng tôi
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight text-balance">
            {COMPANY_INFO.companyName}
          </h1>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            Với phương châm <strong>&ldquo;Kết nối công nghệ – Vươn tầm tương lai&rdquo;</strong>, Hulatech Thịnh Phát chuyên phân phối sỉ &amp; lẻ thiết bị mạng, dây cáp tín hiệu, cáp quang, tủ rack, hệ thống camera CCTV và giải pháp điện nhẹ ELV cho văn phòng, nhà xưởng, tòa nhà và trung tâm dữ liệu trên toàn quốc.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenQuote}
              className="px-5 py-2.5 rounded-lg bg-[#D7150E] hover:bg-[#950C07] text-white text-sm font-bold cursor-pointer"
            >
              Nhận báo giá dự án
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'catalog', title: 'Tất cả sản phẩm' })}
              className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:border-[#D7150E] hover:text-[#D7150E] text-sm font-semibold cursor-pointer"
            >
              Xem danh mục sản phẩm
            </button>
          </div>
        </div>
        <div className="min-h-[260px] bg-slate-900">
          <img
            src={ASSET_IMAGES.heroRack}
            alt="Hạ tầng tủ rack và thiết bị mạng Hulatech"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {[
        {
          title: '100% Chính hãng & Minh bạch',
          desc: 'Toàn bộ sản phẩm phân phối đều có nguồn gốc xuất xứ rõ ràng, đầy đủ chứng chỉ CO, CQ và xuất hóa đơn VAT hợp lệ.',
        },
        {
          title: 'Tư vấn giải pháp trọn gói',
          desc: 'Đội ngũ kỹ sư hỗ trợ bóc tách khối lượng (BOQ), chọn cấu hình tối ưu ngân sách cho nhà thầu cơ điện & doanh nghiệp.',
        },
        {
          title: 'Kho hàng lớn — Giao hỏa tốc',
          desc: 'Sẵn kho số lượng lớn cáp mạng, tủ rack, thiết bị quang tại Hà Nội, giao hỏa tốc 2–3h và vận chuyển toàn quốc 1–3 ngày.',
        },
      ].map((card) => (
        <div key={card.title} className="bg-white border border-slate-200 rounded-lg p-5">
          <ShieldCheck className="w-6 h-6 text-[#D7150E] mb-3" />
          <h2 className="text-base font-extrabold text-slate-900">{card.title}</h2>
          <p className="mt-2 text-xs text-slate-600 leading-relaxed">{card.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

export const PaymentGuideView: React.FC<{ onNavigate: (view: AppView) => void }> = ({
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyBank = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(COMPANY_INFO.bankAccount.replace(/\s+/g, '')).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="max-w-[960px] mx-auto px-4 py-6">
      <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
        <button type="button" onClick={() => onNavigate({ type: 'home' })} className="hover:text-[#D7150E] cursor-pointer">
          Trang chủ
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-semibold text-slate-800">Hướng dẫn thanh toán</span>
      </nav>

      <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6">
        <h1 className="text-2xl font-extrabold text-slate-900">
          Hướng dẫn thanh toán tại Hulatech Thịnh Phát
        </h1>

        <div className="p-5 rounded-lg bg-[#FEF2F2] border border-[#D7150E]/20 space-y-2">
          <div className="flex items-center gap-2 text-sm font-extrabold text-[#D7150E]">
            <CreditCard className="w-5 h-5" />
            1. Chuyển khoản tài khoản công ty (Xuất hóa đơn VAT)
          </div>
          <div className="text-sm text-slate-800 space-y-1 pt-1">
            <div>
              <strong>Ngân hàng:</strong> {COMPANY_INFO.bankName}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <strong>Số tài khoản:</strong>{' '}
              <span className="font-mono-tech font-bold text-[#D7150E] text-base">
                {COMPANY_INFO.bankAccount}
              </span>
              <button
                type="button"
                onClick={handleCopyBank}
                className="px-2.5 py-1 rounded bg-white border border-slate-300 hover:border-[#D7150E] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Đã sao chép' : 'Sao chép STK'}</span>
              </button>
            </div>
            <div>
              <strong>Chủ tài khoản:</strong> {COMPANY_INFO.bankHolder}
            </div>
            <div className="text-xs text-slate-600">
              Nội dung chuyển khoản: <em>Thanh toan don hang + Số điện thoại / Mã đơn</em>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-lg border border-slate-200">
            <h2 className="font-extrabold text-slate-900 mb-1.5">2. Thanh toán khi nhận hàng (COD)</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Áp dụng cho khách hàng lẻ và đơn hàng giao hỏa tốc nội thành Hà Nội hoặc gửi chuyển phát nhanh toàn quốc. Quý khách được đồng kiểm nguyên seal sản phẩm trước khi thanh toán.
            </p>
          </div>
          <div className="p-4 rounded-lg border border-slate-200">
            <h2 className="font-extrabold text-slate-900 mb-1.5">3. Thanh toán hợp đồng dự án (B2B)</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Hỗ trợ ký hợp đồng nguyên tắc, tạm ứng – nghiệm thu linh hoạt cho nhà thầu cơ điện, doanh nghiệp tích hợp hệ thống và khách hàng đại lý thân thiết.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ContactView: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Vui lòng nhập họ tên.';
    if (!validateVietnamesePhone(phone)) errs.phone = 'Số điện thoại không hợp lệ.';
    if (email.trim() && !validateEmail(email)) errs.email = 'Email không hợp lệ.';
    if (!message.trim()) errs.message = 'Vui lòng nhập nội dung cần hỗ trợ.';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSent(true);
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-[1120px] mx-auto px-4 lg:px-6 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <h1 className="text-2xl font-extrabold text-slate-900">Liên hệ Hulatech Thịnh Phát</h1>
          <div className="space-y-3 text-sm text-slate-700">
            <div className="flex items-start gap-3">
              <Building2 className="w-5 h-5 text-[#D7150E] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-slate-900">{COMPANY_INFO.companyName}</div>
                <div className="text-xs text-slate-500">MST: {COMPANY_INFO.taxCode}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#D7150E] shrink-0 mt-0.5" />
              <span>{COMPANY_INFO.address}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-[#D7150E] shrink-0" />
              <span>
                Hotline: <strong className="text-[#D7150E]">{COMPANY_INFO.hotline}</strong> · Zalo:{' '}
                <strong>{COMPANY_INFO.zalo}</strong>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#D7150E] shrink-0" />
              <span>{COMPANY_INFO.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#D7150E] shrink-0" />
              <span>{COMPANY_INFO.workingHours}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <h2 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-2.5">
              Đội ngũ kinh doanh &amp; kỹ thuật trực tiếp
            </h2>
            <div className="space-y-2">
              {CONSULTANTS.map((c) => (
                <div key={c.id} className="flex items-center justify-between text-xs py-1 border-b border-slate-100 last:border-b-0">
                  <span>
                    <strong>{c.name}</strong> — {c.role}
                  </span>
                  <a href={`tel:${c.zalo}`} className="font-mono-tech font-bold text-[#D7150E] hover:underline">
                    {c.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-6">
          <h2 className="text-lg font-extrabold text-slate-900 mb-1">Gửi tin nhắn trực tiếp</h2>
          <p className="text-xs text-slate-500 mb-4">
            Kỹ sư Hulatech sẽ phản hồi tư vấn giải pháp và báo giá sớm nhất.
          </p>

          {sent ? (
            <div className="p-5 rounded-lg bg-emerald-50 border border-emerald-200 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <div className="text-sm font-bold text-slate-900">Đã gửi liên hệ thành công!</div>
              <p className="text-xs text-slate-600">
                Cảm ơn quý khách. Nhân viên phụ trách sẽ gọi lại trong ít phút.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="text-xs font-bold text-[#D7150E] underline cursor-pointer"
              >
                Gửi tin nhắn khác
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <div>
                <label htmlFor="ct-name" className="block text-xs font-bold text-slate-700 mb-1">
                  Họ và tên *
                </label>
                <input
                  id="ct-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#D7150E]"
                />
                {errors.name && <p className="text-xs text-[#D7150E] mt-1">{errors.name}</p>}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="ct-phone" className="block text-xs font-bold text-slate-700 mb-1">
                    Số điện thoại *
                  </label>
                  <input
                    id="ct-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#D7150E]"
                  />
                  {errors.phone && <p className="text-xs text-[#D7150E] mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="ct-email" className="block text-xs font-bold text-slate-700 mb-1">
                    Email
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#D7150E]"
                  />
                  {errors.email && <p className="text-xs text-[#D7150E] mt-1">{errors.email}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="ct-msg" className="block text-xs font-bold text-slate-700 mb-1">
                  Nội dung tư vấn *
                </label>
                <textarea
                  id="ct-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#D7150E]"
                />
                {errors.message && <p className="text-xs text-[#D7150E] mt-1">{errors.message}</p>}
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#D7150E] hover:bg-[#950C07] text-white text-sm font-bold cursor-pointer"
              >
                Gửi yêu cầu tư vấn
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
