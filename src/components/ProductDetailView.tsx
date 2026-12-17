import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  FileText,
  Gift,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { ARTICLES, CATEGORIES, CONSULTANTS, PRODUCTS } from '../data/catalog';
import type { AppView, Product, ProductDatasheet, ProductReview } from '../types/store';
import {
  calculateDiscountPercent,
  formatVnd,
  getVolumeTierDiscount,
  validateReviewInput,
  VOLUME_TIERS,
} from '../utils/storeLogic';
import { ProductVisual } from './BrandVisuals';

interface ProductDetailViewProps {
  product: Product;
  customReviews: ProductReview[];
  isCompared: boolean;
  onNavigate: (view: AppView) => void;
  onAddToCart: (productId: string, quantity: number) => void;
  onBuyNow: (productId: string, quantity: number) => void;
  onToggleCompare: (productId: string) => void;
  onOpenQuote: (defaultProduct?: string) => void;
  onOpenCompanyProfile: () => void;
  onSubmitReview: (productId: string, review: ProductReview) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  customReviews,
  isCompared,
  onNavigate,
  onAddToCart,
  onBuyNow,
  onToggleCompare,
  onOpenQuote,
  onOpenCompanyProfile,
  onSubmitReview,
}) => {
  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [previewDatasheet, setPreviewDatasheet] = useState<ProductDatasheet | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Review form state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewEmail, setReviewEmail] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewErrors, setReviewErrors] = useState<Record<string, string>>({});
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const category = CATEGORIES.find((c) => c.id === product.categoryId);
  const discountPct = calculateDiscountPercent(product.price, product.originalPrice);

  const allReviews = useMemo(
    () => [...customReviews, ...product.initialReviews],
    [customReviews, product.initialReviews]
  );

  const avgRating = useMemo(() => {
    if (allReviews.length === 0) return product.rating;
    const sum = allReviews.reduce((acc, r) => acc + r.rating, 0);
    return Number((sum / allReviews.length).toFixed(1));
  }, [allReviews, product.rating]);

  const accessories = useMemo(
    () =>
      product.accessoryIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [product.accessoryIds]
  );

  const relatedProducts = useMemo(() => {
    const explicit = product.relatedIds
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
    if (explicit.length >= 4) return explicit;
    const extras = PRODUCTS.filter(
      (p) => p.id !== product.id && !explicit.some((e) => e.id === p.id) && p.categoryId === product.categoryId
    );
    return [...explicit, ...extras].slice(0, 5);
  }, [product]);

  const copyText = (key: string, value: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1600);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateReviewInput({
      author: reviewAuthor,
      email: reviewEmail,
      comment: reviewComment,
      rating: reviewRating,
    });
    setReviewErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, '0')}/${String(
      now.getMonth() + 1
    ).padStart(2, '0')}/${now.getFullYear()}`;

    onSubmitReview(product.id, {
      id: `rev-${Date.now()}`,
      author: reviewAuthor.trim(),
      email: reviewEmail.trim(),
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: dateStr,
      verifiedPurchase: true,
    });

    setReviewAuthor('');
    setReviewEmail('');
    setReviewComment('');
    setReviewRating(5);
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3500);
  };

  const gallery = product.gallery.length > 0 ? product.gallery : [product.visual];
  const currentVisual = gallery[Math.min(selectedImgIdx, gallery.length - 1)];

  return (
    <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-5">
      {/* Breadcrumb */}
      <nav aria-label="Đường dẫn sản phẩm" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-4">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'home' })}
          className="hover:text-[#DC0A0A] cursor-pointer"
        >
          Trang chủ
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        {category && (
          <>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'catalog', categoryId: category.id })}
              className="hover:text-[#DC0A0A] cursor-pointer"
            >
              {category.name}
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
          </>
        )}
        <span className="text-slate-800 font-semibold line-clamp-1">{product.name}</span>
      </nav>

      {/* Main PDP Hero Card (Exact VTX 2-column gallery/policies + purchase/consultant layout) */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 lg:p-6 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] gap-7 items-start">
          {/* Left Column: Sticky Gallery + Company Profile/Quote CTAs + Policies */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-white border border-slate-200 rounded-lg p-5 flex items-center justify-center overflow-hidden">
              {discountPct && (
                <span className="absolute top-3 left-3 z-10 px-2.5 py-1 bg-[#DC0A0A] text-white text-xs font-bold rounded-sm tabular-nums">
                  GIẢM {discountPct}%
                </span>
              )}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Phóng to ảnh sản phẩm"
                className="w-full h-full flex items-center justify-center cursor-zoom-in"
              >
                <ProductVisual
                  variant={currentVisual}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </button>
            </div>

            {/* Thumbnail Strip */}
            {gallery.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {gallery.map((v, idx) => (
                  <button
                    key={`${v}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImgIdx(idx)}
                    aria-label={`Xem ảnh ${idx + 1}`}
                    className={`w-16 h-16 aspect-square p-1.5 rounded-md border bg-white shrink-0 flex items-center justify-center overflow-hidden cursor-pointer transition-colors ${
                      idx === selectedImgIdx
                        ? 'border-[#DC0A0A] ring-1 ring-[#DC0A0A]'
                        : 'border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <ProductVisual variant={v} alt={`${product.name} - góc ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}

            {/* Hồ sơ năng lực & Yêu cầu báo giá (Exact VTX B2B Controls) */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onOpenCompanyProfile}
                className="py-2.5 px-3 rounded-lg border border-slate-300 hover:border-[#DC0A0A] hover:text-[#DC0A0A] text-slate-800 text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#DC0A0A]" />
                <span>Hồ sơ năng lực</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenQuote(`${product.name} (Mã: ${product.sku})`)}
                className="py-2.5 px-3 rounded-lg border border-[#DC0A0A] bg-[#FFF1F1] hover:bg-[#DC0A0A] text-[#DC0A0A] hover:text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Yêu cầu báo giá</span>
              </button>
            </div>

            {/* Cẩm nang & Chính sách mua hàng */}
            <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/70 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                <span>Cẩm nang mua hàng</span>
                <div className="flex items-center gap-3 text-[#DC0A0A]">
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'payment' })}
                    className="hover:underline cursor-pointer"
                  >
                    Thanh toán →
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'contact' })}
                    className="hover:underline cursor-pointer"
                  >
                    Liên hệ →
                  </button>
                </div>
              </div>

              <div className="pt-2.5 border-t border-slate-200 space-y-2 text-xs text-slate-600">
                <div className="font-bold text-slate-900">
                  Chính sách khi mua hàng tại Hulatech Thịnh Phát
                </div>
                <p className="flex items-start gap-2">
                  <Truck className="w-4 h-4 text-[#DC0A0A] shrink-0 mt-0.5" />
                  <span>Giao nhanh toàn quốc 1–3 ngày, hỏa tốc 2–3h nội thành Hà Nội.</span>
                </p>
                <p className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#DC0A0A] shrink-0 mt-0.5" />
                  <span>Bảo hành chính hãng theo tiêu chuẩn nhà sản xuất, đầy đủ CO/CQ.</span>
                </p>
                <p className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#DC0A0A] shrink-0 mt-0.5" />
                  <span>Hỗ trợ đổi trả linh hoạt trong 7 ngày nếu phát sinh lỗi kỹ thuật.</span>
                </p>
              </div>
            </div>

            {/* Quà tặng & Cam kết (Moved to left column to balance column height) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 text-xs">
              <div className="border border-slate-200 rounded-lg p-3.5 bg-white">
                <div className="font-extrabold text-[#DC0A0A] flex items-center gap-1.5 mb-2">
                  <Gift className="w-4 h-4" />
                  QUÀ TẶNG VÀ ƯU ĐÃI
                </div>
                <ol className="space-y-1.5 text-slate-700 list-decimal list-inside">
                  <li>Chiết khấu dự án lên tới 15% cho đơn số lượng lớn.</li>
                  <li>Tư vấn sơ đồ mạng – quang &amp; cấu hình kỹ thuật miễn phí.</li>
                  <li>Hỗ trợ giao nhanh tận chân công trình toàn quốc.</li>
                </ol>
              </div>
              <div className="border border-slate-200 rounded-lg p-3.5 bg-white">
                <div className="font-extrabold text-slate-900 flex items-center gap-1.5 mb-2">
                  <ShieldCheck className="w-4 h-4 text-[#DC0A0A]" />
                  CAM KẾT TỪ HULATECH
                </div>
                <ul className="space-y-1.5 text-slate-700">
                  <li>✓ 100% hàng chính hãng, nguyên seal nhà sản xuất.</li>
                  <li>✓ Đầy đủ giấy tờ CO/CQ phục vụ nghiệm thu dự án.</li>
                  <li>✓ Xuất hóa đơn VAT điện tử đầy đủ cho mọi đơn hàng.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Title, Specs Overview, Datasheets, Contiguous Purchase Module, Consultants */}
          <div className="min-w-0">
            <div className="flex items-start justify-between gap-3">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug text-balance">
                {product.name}
              </h1>
              <button
                type="button"
                onClick={() => copyText('title', product.name)}
                aria-label="Sao chép tên sản phẩm"
                title="Sao chép tên sản phẩm"
                className="p-2 rounded-md border border-slate-200 text-slate-500 hover:text-[#DC0A0A] hover:border-[#DC0A0A] shrink-0 cursor-pointer"
              >
                {copiedField === 'title' ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Clean unboxed metadata row */}
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
              {category && (
                <span>
                  Danh mục:{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'catalog', categoryId: category.id })}
                    className="font-semibold text-slate-800 hover:text-[#DC0A0A] cursor-pointer"
                  >
                    {category.name}
                  </button>
                </span>
              )}
              <span aria-hidden="true">|</span>
              <span>
                Hãng:{' '}
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'catalog', brand: product.brand })}
                  className="font-semibold text-slate-800 hover:text-[#DC0A0A] cursor-pointer"
                >
                  {product.brand}
                </button>
              </span>
              <span aria-hidden="true">|</span>
              <span className="inline-flex items-center gap-1">
                Mã SP:{' '}
                <strong className="font-mono-tech text-slate-900">{product.sku}</strong>
                <button
                  type="button"
                  onClick={() => copyText('sku', product.sku)}
                  aria-label="Sao chép mã sản phẩm"
                  className="text-slate-400 hover:text-[#DC0A0A] cursor-pointer"
                >
                  {copiedField === 'sku' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </span>
            </div>

            {/* Rating + Sold + Availability */}
            <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs pb-4 border-b border-slate-200">
              <a href="#pdp-reviews" className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#DC0A0A]">
                <span className="flex items-center text-amber-400">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`w-3.5 h-3.5 ${
                        n <= Math.round(avgRating) ? 'fill-amber-400' : 'text-slate-300'
                      }`}
                    />
                  ))}
                </span>
                <strong className="tabular-nums">{avgRating.toFixed(1)}</strong>
                <span className="text-slate-500">({allReviews.length} đánh giá)</span>
              </a>
              <span className="text-slate-500 tabular-nums">
                Đã bán: <strong className="text-slate-800">{product.soldCount.toLocaleString('vi-VN')}</strong>
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {product.inStock ? 'Sẵn hàng' : 'Đặt hàng 2-3 ngày'}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#DC0A0A]">
                <Truck className="w-3.5 h-3.5" />
                Giao hàng: {product.shippingLabel}
              </span>
            </div>

            {/* Contiguous Purchase Module with B2B Volume Tier Pricing */}
            <div className="mt-4 p-4 sm:p-5 rounded-xl bg-[#FFF1F1]/75 border border-[#DC0A0A]/20">
              {(() => {
                const { currentTier } = getVolumeTierDiscount(quantity);
                return (
                  <>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <div className="text-xs font-medium text-slate-500">Giá tham khảo:</div>
                        <div className="flex flex-wrap items-baseline gap-2.5 mt-0.5">
                          <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#DC0A0A] tabular-nums">
                            {formatVnd(product.price)}
                          </span>
                          {product.originalPrice && product.price !== null && (
                            <span className="text-sm text-slate-400 line-through tabular-nums">
                              {formatVnd(product.originalPrice)}
                            </span>
                          )}
                          <span className="text-xs text-slate-500">(Chưa bao gồm VAT)</span>
                        </div>
                        {product.price !== null && currentTier.discountPercent > 0 && (
                          <div className="mt-1 text-xs font-bold text-emerald-700">
                            ✓ Áp dụng ưu đãi bậc {currentTier.label}: giảm thêm {currentTier.discountPercent}% khi đặt {quantity} sản phẩm
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleCompare(product.id)}
                        className={`px-3 py-1.5 rounded-md border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                          isCompared
                            ? 'bg-[#DC0A0A] text-white border-[#DC0A0A]'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-[#DC0A0A] hover:text-[#DC0A0A]'
                        }`}
                      >
                        {isCompared ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        <span>{isCompared ? 'Đang so sánh' : 'So sánh sản phẩm'}</span>
                      </button>
                    </div>

                    {/* Clickable B2B Bulk Volume Tier Selector (Tablet & Desktop only) */}
                    {product.price !== null && (
                      <div className="hidden md:block mt-3.5 pt-3.5 border-t border-[#DC0A0A]/15">
                        <div className="text-xs font-bold text-slate-700 mb-2">
                          Mua nhiều giảm giá lên tới 8%:
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {VOLUME_TIERS.map((tier) => {
                            const active = currentTier.minQty === tier.minQty;
                            return (
                              <button
                                key={tier.label}
                                type="button"
                                onClick={() => setQuantity(tier.minQty)}
                                aria-label={`Chọn mức ${tier.label}${tier.discountPercent > 0 ? ` giảm ${tier.discountPercent}%` : ''}`}
                                className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                                  active
                                    ? 'bg-white border-[#DC0A0A] ring-1 ring-[#DC0A0A] shadow-xs'
                                    : 'bg-white/75 border-slate-200 hover:border-[#DC0A0A]/60'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-1 text-xs font-extrabold text-slate-900">
                                  <span>{tier.label}</span>
                                  {tier.discountPercent > 0 && (
                                    <span className="text-[#DC0A0A]">-{tier.discountPercent}%</span>
                                  )}
                                </div>
                                <div className="mt-1 text-[11px] font-semibold text-slate-600 leading-snug">
                                  {tier.perk}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </>
                );
              })()}

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {/* Quantity Stepper */}
                <div className="flex items-center border border-slate-300 rounded-lg bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Giảm số lượng"
                    className="w-10 h-11 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={999}
                    aria-label="Số lượng sản phẩm"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                    className="w-12 h-11 text-center text-sm font-bold text-slate-900 tabular-nums focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(999, q + 1))}
                    aria-label="Tăng số lượng"
                    className="w-10 h-11 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {product.price !== null ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onBuyNow(product.id, quantity)}
                      className="flex-1 min-w-[160px] h-11 px-5 rounded-lg bg-[#DC0A0A] hover:bg-[#8F0007] text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Đặt Mua ngay
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(product.id, quantity)}
                      className="flex-1 min-w-[170px] h-11 px-5 rounded-lg bg-white border-2 border-[#DC0A0A] text-[#DC0A0A] hover:bg-[#FFF1F1] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Thêm vào giỏ hàng</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => onOpenQuote(`${product.name} (SL: ${quantity})`)}
                      className="flex-1 min-w-[190px] h-11 px-5 rounded-lg bg-[#DC0A0A] hover:bg-[#8F0007] text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Nhận báo giá dự án ngay
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(product.id, quantity)}
                      className="h-11 px-4 rounded-lg bg-white border border-slate-300 hover:border-[#DC0A0A] text-slate-800 hover:text-[#DC0A0A] text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Thêm vào danh sách báo giá</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Tổng quan sản phẩm (Specs bullet list) */}
            <div className="mt-5">
              <h2 className="text-sm font-extrabold text-slate-900 mb-2">Tổng quan sản phẩm</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[13px] text-slate-700">
                {product.highlights.map((h) => (
                  <li key={h.label} className="flex items-start gap-1.5">
                    <span className="text-[#DC0A0A] font-bold">•</span>
                    <span>
                      <strong className="text-slate-900">{h.label}:</strong> {h.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tài liệu kỹ thuật (Datasheet PDF downloads) */}
            {product.datasheets.length > 0 && (
              <div className="mt-4 space-y-2">
                {product.datasheets.map((ds) => (
                  <button
                    key={ds.title}
                    type="button"
                    onClick={() => setPreviewDatasheet(ds)}
                    className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-slate-200 hover:border-[#DC0A0A] hover:bg-[#FFF1F1]/40 transition-colors text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileText className="w-5 h-5 text-[#DC0A0A] shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-800 truncate">{ds.title}</div>
                        <div className="text-[11px] text-slate-500">
                          {ds.size} · File {ds.format}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#DC0A0A] inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="w-3.5 h-3.5" />
                      Xem / Tải
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* Tư vấn & báo giá trực tiếp (Prominent Hulatech Contact Block) */}
            <div className="mt-6 border-2 border-[#DC0A0A]/25 rounded-xl overflow-hidden bg-white shadow-md">
              <div className="px-3.5 py-3 sm:px-5 sm:py-3.5 bg-[#0B0C0E] border-t-[3px] border-t-[#DC0A0A] text-white flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-7 h-7 rounded-lg hlt-brand-gradient flex items-center justify-center shrink-0">
                    <Phone className="w-3.5 h-3.5 text-white" />
                  </span>
                  <h2 className="text-[13px] sm:text-[15px] font-extrabold uppercase tracking-wide text-white leading-snug">
                    Tư vấn &amp; báo giá trực tiếp
                  </h2>
                </div>
                <span className="text-[11px] sm:text-xs font-semibold text-zinc-200 bg-white/10 px-2.5 py-1 rounded-md whitespace-nowrap">
                  Phản hồi trong 5 phút
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {CONSULTANTS.map((c) => (
                  <div
                    key={c.id}
                    className="px-3 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3 bg-gradient-to-r from-white to-[#FFF9F9]/70 hover:to-[#FFF1F1]/70 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                      <span
                        aria-hidden="true"
                        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0B0C0E] text-white font-display font-extrabold text-sm flex items-center justify-center shrink-0 ring-2 ring-[#DC0A0A]/25"
                      >
                        {c.name.split(' ').pop()?.charAt(0) || 'H'}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[15px] sm:text-base font-extrabold text-[#0B0C0E] leading-tight">
                          {c.name}
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5 truncate">{c.role}</div>
                      </div>
                    </div>
                    <div className="w-full sm:w-auto min-w-0 flex flex-wrap sm:flex-nowrap items-center gap-1.5 sm:gap-2">
                      <a
                        href={`tel:${c.zalo}`}
                        className="flex-1 min-w-0 sm:flex-initial px-2.5 sm:px-3.5 py-2 rounded-lg bg-[#FFF1F1] hover:bg-[#DC0A0A] text-[#DC0A0A] hover:text-white border border-[#DC0A0A]/25 font-mono-tech text-[13px] sm:text-[15px] tracking-tight sm:tracking-normal font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                        <span>{c.phone}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => copyText(c.id, c.zalo)}
                        aria-label={`Sao chép số của ${c.name}`}
                        title="Sao chép số điện thoại"
                        className="p-2 sm:p-2.5 rounded-lg border border-slate-200 bg-white hover:border-[#DC0A0A] text-slate-500 hover:text-[#DC0A0A] transition-colors cursor-pointer shrink-0"
                      >
                        {copiedField === c.id ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                      <a
                        href={`https://zalo.me/${c.zalo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Nhắn Zalo ${c.name} (${c.phone})`}
                        className="px-3 sm:px-4 py-2 rounded-lg bg-[#0068FF] hover:bg-[#0055D4] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1 shadow-sm shadow-blue-600/25 transition-colors whitespace-nowrap cursor-pointer shrink-0"
                      >
                        Chat Zalo
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Phụ kiện thường mua cùng */}
      {accessories.length > 0 && (
        <section className="mt-6 bg-white border border-slate-200 rounded-lg p-5">
          <h2 className="text-base font-extrabold text-slate-900 mb-3.5">
            Phụ kiện thường mua cùng <span className="text-[#DC0A0A]">{product.name}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {accessories.map((acc) => (
              <div
                key={acc.id}
                className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:border-[#DC0A0A]/60 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'product', productId: acc.id })}
                  className="w-16 h-14 shrink-0 bg-white border border-slate-100 rounded p-1 cursor-pointer"
                >
                  <ProductVisual variant={acc.visual} alt={acc.name} />
                </button>
                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'product', productId: acc.id })}
                    className="text-xs font-semibold text-slate-800 hover:text-[#DC0A0A] line-clamp-2 text-left cursor-pointer"
                  >
                    {acc.name}
                  </button>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#DC0A0A] tabular-nums">
                      {formatVnd(acc.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAddToCart(acc.id, 1)}
                      className="text-[11px] font-bold text-slate-700 hover:text-[#DC0A0A] underline cursor-pointer"
                    >
                      + Mua kèm
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Below Fold: 2-Column Content (Specs + Description + FAQ + Reviews) + Right Sidebar */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start">
        <div className="space-y-6 min-w-0">
          {/* Technical Specs Table */}
          <section id="pdp-specs" className="bg-white border border-slate-200 rounded-lg p-5">
            <h2 className="text-base font-extrabold text-slate-900 pb-3 mb-4 border-b border-slate-100">
              Thông số kỹ thuật chi tiết
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <tbody className="divide-y divide-slate-100">
                  {[...product.highlights, ...product.fullSpecs].map((row, idx) => (
                    <tr key={`${row.label}-${idx}`} className={idx % 2 === 0 ? 'bg-slate-50/60' : 'bg-white'}>
                      <td className="py-2.5 px-3 font-semibold text-slate-700 w-[38%] align-top">
                        {row.label}
                      </td>
                      <td className="py-2.5 px-3 text-slate-800">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Product Description */}
          <section id="pdp-description" className="bg-white border border-slate-200 rounded-lg p-5">
            <h2 className="text-base font-extrabold text-slate-900 pb-3 mb-4 border-b border-slate-100">
              Mô tả sản phẩm
            </h2>
            <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
              {product.descriptionParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </section>

          {/* FAQ Accordion */}
          {product.faqs.length > 0 && (
            <section className="bg-white border border-slate-200 rounded-lg p-5">
              <h2 className="text-base font-extrabold text-slate-900 pb-3 mb-3 border-b border-slate-100">
                Câu hỏi thường gặp
              </h2>
              <div className="divide-y divide-slate-100">
                {product.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.question} className="py-2.5">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-3 text-left text-sm font-bold text-slate-800 hover:text-[#DC0A0A] cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-[#DC0A0A]' : 'text-slate-400'
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Reviews & Interactive Submission Form */}
          <section id="pdp-reviews" className="bg-white border border-slate-200 rounded-lg p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  Đánh giá &amp; bình luận ({allReviews.length})
                </h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-2xl font-extrabold text-[#DC0A0A] tabular-nums">
                    {avgRating.toFixed(1)}/5
                  </span>
                  <span className="flex items-center text-amber-400">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </span>
                </div>
              </div>
            </div>

            {/* Reviews List */}
            {allReviews.length > 0 ? (
              <div className="space-y-4 mb-6">
                {allReviews.map((rev) => (
                  <div key={rev.id} className="pb-4 border-b border-slate-100 last:border-b-0">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#FFF1F1] text-[#DC0A0A] font-bold text-xs flex items-center justify-center shrink-0">
                        {rev.author.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-900">{rev.author}</span>
                          {rev.verifiedPurchase && (
                            <span className="text-[11px] text-emerald-700 font-medium">
                              · Đã mua tại Hulatech
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <span className="flex items-center text-amber-400">
                            {[1, 2, 3, 4, 5].map((n) => (
                              <Star
                                key={n}
                                className={`w-3 h-3 ${
                                  n <= rev.rating ? 'fill-amber-400' : 'text-slate-200'
                                }`}
                              />
                            ))}
                          </span>
                          <span>{rev.date}</span>
                        </div>
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-slate-700 leading-relaxed pl-10">
                      {rev.comment}
                    </p>
                    {rev.reply && (
                      <div className="mt-2.5 ml-10 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                        <div className="font-bold text-[#DC0A0A]">{rev.reply.author}</div>
                        <p className="text-slate-700 mt-1">{rev.reply.text}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500 mb-6">
                Chưa có đánh giá nào. Hãy là người đầu tiên chia sẻ trải nghiệm về sản phẩm này.
              </p>
            )}

            {/* Submit Review Form */}
            <form onSubmit={handleReviewSubmit} noValidate className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-[#DC0A0A]" />
                  Gửi đánh giá hoặc câu hỏi của bạn
                </h3>
                <div className="flex items-center gap-1" role="group" aria-label="Chọn số sao">
                  <span className="text-xs text-slate-500 mr-1">Đánh giá:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      aria-label={`${star} sao`}
                      className="p-0.5 cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= reviewRating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="review-comment" className="sr-only">
                  Nội dung đánh giá
                </label>
                <textarea
                  id="review-comment"
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Chia sẻ đánh giá hoặc đặt câu hỏi về sản phẩm..."
                  className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#DC0A0A]"
                />
                {reviewErrors.comment && (
                  <p className="text-xs text-[#DC0A0A] mt-1">{reviewErrors.comment}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="review-author" className="sr-only">
                    Họ và tên
                  </label>
                  <input
                    id="review-author"
                    type="text"
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder="Họ và tên *"
                    className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#DC0A0A]"
                  />
                  {reviewErrors.author && (
                    <p className="text-xs text-[#DC0A0A] mt-1">{reviewErrors.author}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="review-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="review-email"
                    type="email"
                    value={reviewEmail}
                    onChange={(e) => setReviewEmail(e.target.value)}
                    placeholder="Email *"
                    className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#DC0A0A]"
                  />
                  {reviewErrors.email && (
                    <p className="text-xs text-[#DC0A0A] mt-1">{reviewErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                {reviewSubmitted ? (
                  <span className="text-xs font-semibold text-emerald-700">
                    ✓ Đánh giá của bạn đã được ghi nhận!
                  </span>
                ) : (
                  <span className="text-xs text-slate-500">
                    Đánh giá chân thực giúp cộng đồng kỹ sư lựa chọn thiết bị phù hợp.
                  </span>
                )}
                <button
                  type="submit"
                  className="px-5 py-2 rounded-md bg-[#DC0A0A] hover:bg-[#8F0007] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Gửi đánh giá</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* Right Sidebar: Related Products & Product Knowledge (Exact VTX PDP Sidebar) */}
        <aside className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <h2 className="text-sm font-extrabold text-slate-900 pb-2.5 mb-3 border-b border-slate-100">
              Sản phẩm liên quan
            </h2>
            <div className="space-y-3">
              {relatedProducts.map((rp) => (
                <button
                  key={rp.id}
                  type="button"
                  onClick={() => onNavigate({ type: 'product', productId: rp.id })}
                  className="w-full flex items-center gap-3 text-left group cursor-pointer"
                >
                  <div className="w-16 h-16 aspect-square bg-white border border-slate-100 rounded p-1 shrink-0 flex items-center justify-center overflow-hidden">
                    <ProductVisual variant={rp.visual} alt={rp.name} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-slate-800 group-hover:text-[#DC0A0A] line-clamp-2">
                      {rp.name}
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-[11px]">
                      <span className="font-bold text-[#DC0A0A] tabular-nums">
                        {formatVnd(rp.price)}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-500">★ {rp.rating.toFixed(1)}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <h2 className="text-sm font-extrabold text-slate-900 pb-2.5 mb-3 border-b border-slate-100 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#DC0A0A]" />
              Kiến thức sản phẩm
            </h2>
            <div className="space-y-3">
              {ARTICLES.slice(0, 5).map((art) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => onNavigate({ type: 'news', articleId: art.id })}
                  className="w-full text-left group cursor-pointer block pb-2.5 border-b border-slate-100 last:border-b-0 last:pb-0"
                >
                  <div className="text-xs font-semibold text-slate-800 group-hover:text-[#DC0A0A] line-clamp-2">
                    {art.title}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {art.category} · {art.date}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Datasheet Preview Modal */}
      {previewDatasheet && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={previewDatasheet.title}
        >
          <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-[#DC0A0A] shrink-0" />
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">{previewDatasheet.title}</h3>
                  <div className="text-xs text-slate-500">
                    {previewDatasheet.format} · {previewDatasheet.size} · Mã SP: {product.sku}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDatasheet(null)}
                aria-label="Đóng tài liệu"
                className="p-1 text-slate-400 hover:text-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-4 text-sm text-slate-700 leading-relaxed">{previewDatasheet.summary}</p>
            <div className="mt-4 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
              {product.highlights.slice(0, 5).map((h) => (
                <div key={h.label}>
                  <strong>{h.label}:</strong> {h.value}
                </div>
              ))}
            </div>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPreviewDatasheet(null)}
                className="px-4 py-2 rounded-md border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Đóng
              </button>
              <button
                type="button"
                onClick={() => {
                  const content = `${previewDatasheet.title}\nSản phẩm: ${product.name}\nMã SP: ${product.sku}\nHãng: ${product.brand}\n\nTHÔNG SỐ KỸ THUẬT:\n${[
                    ...product.highlights,
                    ...product.fullSpecs,
                  ]
                    .map((s) => `- ${s.label}: ${s.value}`)
                    .join('\n')}\n\nPhân phối bởi Công ty TNHH Hulatech Thịnh Phát | Hotline: 0973 464 486`;
                  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `Hulatech-Datasheet-${product.sku}.txt`;
                  a.click();
                  URL.revokeObjectURL(url);
                  setPreviewDatasheet(null);
                }}
                className="px-4 py-2 rounded-md bg-[#DC0A0A] hover:bg-[#8F0007] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Tải bản thông số
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Zoom Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh phóng to"
        >
          <div
            className="relative bg-white rounded-xl max-w-3xl w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Đóng ảnh phóng to"
              className="absolute top-3 right-3 p-2 rounded-full bg-slate-100 hover:bg-[#DC0A0A] hover:text-white text-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[4/3] max-h-[70vh] flex items-center justify-center">
              <ProductVisual variant={currentVisual} alt={product.name} />
            </div>
            <div className="mt-3 text-center text-sm font-semibold text-slate-800">
              {product.name}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
