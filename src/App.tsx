/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CartDrawer, CheckoutView } from './components/CartDrawerAndCheckout';
import { CatalogView } from './components/CatalogView';
import { CategoryQuickStrip } from './components/CategoryQuickStrip';
import { CompareBarAndModal } from './components/CompareBarAndModal';
import { EnterpriseFaqSection } from './components/EnterpriseFaqSection';
import { EnterpriseProofSection } from './components/EnterpriseProofSection';
import { FloatingWidgets } from './components/FloatingWidgets';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  AboutView,
  ContactView,
  HomeMediaSections,
  NewsView,
  PaymentGuideView,
  VideoPlayerModal,
  VideosView,
} from './components/MediaAndInfoViews';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ProductDetailView } from './components/ProductDetailView';
import { ProjectBundleSection } from './components/ProjectBundleSection';
import { QuickViewModal } from './components/QuickViewModal';
import { CompanyProfileModal, QuoteModal } from './components/QuoteAndProfileModals';
import { TabbedCatalogShowcase } from './components/TabbedCatalogShowcase';
import { PRODUCTS } from './data/catalog';
import type {
  AppView,
  CartItem,
  OrderRecord,
  Product,
  ProductReview,
  QuoteRecord,
  VideoItem,
} from './types/store';
import {
  applySeoToDocument,
  buildSeoForView,
  parseUrlToView,
  serializeViewToUrl,
} from './utils/seo';
import { calculateCartTotals, toggleCompareList } from './utils/storeLogic';

const STORAGE_KEYS = {
  cart: 'hulatech_cart_v1',
  compare: 'hulatech_compare_v1',
  recent: 'hulatech_recent_v1',
  reviews: 'hulatech_reviews_v1',
  orders: 'hulatech_orders_v1',
  quotes: 'hulatech_quotes_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [view, setView] = useState<AppView>(() =>
    typeof window !== 'undefined' ? parseUrlToView(window.location.search) : { type: 'home' }
  );
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.compare, [])
  );
  const [recentIds, setRecentIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.recent, [])
  );
  const [reviewsByProduct, setReviewsByProduct] = useState<Record<string, ProductReview[]>>(() =>
    readStorage(STORAGE_KEYS.reviews, {})
  );
  const [orderHistory, setOrderHistory] = useState<OrderRecord[]>(() =>
    readStorage(STORAGE_KEYS.orders, [])
  );
  const [, setQuoteHistory] = useState<QuoteRecord[]>(() =>
    readStorage(STORAGE_KEYS.quotes, [])
  );

  // Overlays & Modals
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quoteModalState, setQuoteModalState] = useState<{ open: boolean; product?: string }>({
    open: false,
  });
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Dynamic SEO metadata + Schema.org JSON-LD sync on every route/view change
  useEffect(() => {
    const seoPayload = buildSeoForView(view, window.location.origin);
    applySeoToDocument(seoPayload);
  }, [view]);

  // Browser Back/Forward URL synchronization
  useEffect(() => {
    const onPopState = () => {
      setView(parseUrlToView(window.location.search));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
    } catch {
      // ignore
    }
  }, [compareIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recentIds));
    } catch {
      // ignore
    }
  }, [recentIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviewsByProduct));
    } catch {
      // ignore
    }
  }, [reviewsByProduct]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orderHistory));
    } catch {
      // ignore
    }
  }, [orderHistory]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((cur) => (cur === msg ? null : cur));
    }, 2800);
  };

  const navigateTo = (nextView: AppView) => {
    if (nextView.type === 'product') {
      setRecentIds((prev) =>
        [nextView.productId, ...prev.filter((id) => id !== nextView.productId)].slice(0, 6)
      );
    }
    setView(nextView);
    try {
      const nextUrl = serializeViewToUrl(nextView);
      if (window.location.pathname + window.location.search !== nextUrl) {
        window.history.pushState(null, '', nextUrl);
      }
    } catch {
      // ignore history errors in sandboxed frames
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (productId: string, quantity = 1) => {
    const prod = PRODUCTS.find((p) => p.id === productId);
    setCart((prev) => {
      const existing = prev.find((it) => it.productId === productId);
      if (existing) {
        return prev.map((it) =>
          it.productId === productId ? { ...it, quantity: it.quantity + quantity } : it
        );
      }
      return [...prev, { productId, quantity }];
    });
    if (prod) {
      showToast(`Đã thêm ${quantity} × "${prod.name.slice(0, 40)}..." vào giỏ`);
    }
  };

  const handleAddBundleToCart = (bundleItems: CartItem[], bundleName: string) => {
    setCart((prev) => {
      const next = [...prev];
      for (const bItem of bundleItems) {
        const idx = next.findIndex((x) => x.productId === bItem.productId);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + bItem.quantity };
        } else {
          next.push({ ...bItem });
        }
      }
      return next;
    });
    showToast(`Đã thêm trọn bộ "${bundleName}" vào giỏ hàng`);
    setCartDrawerOpen(true);
  };

  const handleBuyNow = (productId: string, quantity = 1) => {
    handleAddToCart(productId, quantity);
    setCartDrawerOpen(false);
    navigateTo({ type: 'checkout' });
  };

  const handleUpdateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((it) => it.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((it) => (it.productId === productId ? { ...it, quantity: qty } : it))
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((it) => it.productId !== productId));
  };

  const handleToggleCompare = (productId: string) => {
    const result = toggleCompareList(compareIds, productId, 4);
    setCompareIds(result.ids);
    if (result.status === 'full') {
      showToast('Chỉ so sánh tối đa 4 sản phẩm cùng lúc.');
    } else if (result.status === 'added') {
      showToast(`Đã thêm vào danh sách so sánh (${result.ids.length}/4)`);
    }
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrderHistory((prev) => [order, ...prev]);
    setCart([]);
    showToast(`Đặt hàng thành công #${order.orderCode}`);
  };

  const handleSaveQuote = (record: QuoteRecord) => {
    setQuoteHistory((prev) => {
      const next = [record, ...prev];
      try {
        localStorage.setItem(STORAGE_KEYS.quotes, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    showToast(`Đã tiếp nhận yêu cầu báo giá #${record.id}`);
  };

  const handleSubmitReview = (productId: string, review: ProductReview) => {
    setReviewsByProduct((prev) => ({
      ...prev,
      [productId]: [review, ...(prev[productId] || [])],
    }));
  };

  const scrollToBundle = () => {
    const el = document.getElementById('bom-configurator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const productMap = useMemo(() => new Map(PRODUCTS.map((p) => [p.id, p])), []);
  const cartSummary = useMemo(
    () => calculateCartTotals(cart, productMap, false, 'standard'),
    [cart, productMap]
  );

  const compareProducts = useMemo(
    () =>
      compareIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [compareIds]
  );

  const recentProducts = useMemo(
    () =>
      recentIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [recentIds]
  );

  const activeProduct =
    view.type === 'product'
      ? PRODUCTS.find((p) => p.id === view.productId) || PRODUCTS[0]
      : null;

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#FAFAFA] ${
        compareProducts.length > 0 ? 'pb-32 md:pb-16' : 'pb-16 md:pb-0'
      }`}
    >
      {/* Semantic Accessibility Skip-to-Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#D7150E] focus:text-white focus:text-xs focus:font-bold focus:shadow-xl"
      >
        Chuyển nhanh tới nội dung chính
      </a>

      <Header
        currentView={view}
        cartCount={cartSummary.totalQuantity}
        cartSubtotal={cartSummary.netSubtotal}
        mobileSearchOpen={mobileSearchOpen}
        onMobileSearchOpenChange={setMobileSearchOpen}
        onNavigate={navigateTo}
        onOpenCart={() => setCartDrawerOpen(true)}
        onOpenQuote={(defaultProduct) =>
          setQuoteModalState({ open: true, product: defaultProduct })
        }
        onQuickAdd={(id) => handleAddToCart(id, 1)}
      />

      <main id="main-content" className="flex-1">
        {view.type === 'home' && (
          <>
            {/* 1. Modern Dark Obsidian Split Hero + Inline 15-Min Quote Engine */}
            <HeroSection
              onNavigate={navigateTo}
              onAddToCart={(id) => handleAddToCart(id, 1)}
              onScrollToBundle={scrollToBundle}
              onQuickLeadSubmit={handleSaveQuote}
            />

            {/* 2. Quick-Access Architectural Category Strip (8-Col PC / Swipe Rail Mobile & Tablet) */}
            <CategoryQuickStrip onNavigate={navigateTo} />

            {/* 3. Interactive Tabbed Catalog Showcase (Horizontal Category Shelves on Mobile, 3-Col Tablet, 4-Col PC) */}
            <TabbedCatalogShowcase
              compareIds={compareIds}
              onNavigate={navigateTo}
              onToggleCompare={handleToggleCompare}
              onAddToCart={(id) => handleAddToCart(id, 1)}
              onRequestQuote={(name) => setQuoteModalState({ open: true, product: name })}
              onQuickView={(prod) => setQuickViewProduct(prod)}
            />

            {/* 4. Interactive B2B Project Bundle & BOM Configurator */}
            <ProjectBundleSection
              onAddBundleToCart={handleAddBundleToCart}
              onRequestBundleQuote={(summary) =>
                setQuoteModalState({ open: true, product: summary })
              }
              onSelectProduct={(id) => navigateTo({ type: 'product', productId: id })}
            />

            {/* 5. Attributable Enterprise Case Studies & Testimonials */}
            <EnterpriseProofSection
              onOpenCompanyProfile={() => setProfileModalOpen(true)}
              onOpenQuote={() => setQuoteModalState({ open: true })}
            />

            {/* 6. B2B Project FAQ Accordion (1:1 synced with FAQPage JSON-LD) */}
            <EnterpriseFaqSection onOpenQuote={() => setQuoteModalState({ open: true })} />

            {/* 7. Technical News, Video Reviews & Partner Brands */}
            <HomeMediaSections
              onNavigate={navigateTo}
              onPlayVideo={(vid) => setActiveVideo(vid)}
            />
          </>
        )}

        {view.type === 'catalog' && (
          <CatalogView
            initialCategoryId={view.categoryId}
            initialSubcategoryId={view.subcategoryId}
            initialBrand={view.brand}
            initialQuery={view.query}
            initialPromoOnly={view.promoOnly}
            pageTitle={view.title}
            compareIds={compareIds}
            onNavigate={navigateTo}
            onToggleCompare={handleToggleCompare}
            onAddToCart={(id) => handleAddToCart(id, 1)}
            onRequestQuote={(name) => setQuoteModalState({ open: true, product: name })}
            onQuickView={(prod) => setQuickViewProduct(prod)}
          />
        )}

        {view.type === 'product' && activeProduct && (
          <ProductDetailView
            product={activeProduct}
            customReviews={reviewsByProduct[activeProduct.id] || []}
            isCompared={compareIds.includes(activeProduct.id)}
            onNavigate={navigateTo}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onToggleCompare={handleToggleCompare}
            onOpenQuote={(defaultProduct) =>
              setQuoteModalState({ open: true, product: defaultProduct })
            }
            onOpenCompanyProfile={() => setProfileModalOpen(true)}
            onSubmitReview={handleSubmitReview}
          />
        )}

        {view.type === 'checkout' && (
          <CheckoutView
            items={cart}
            orderHistory={orderHistory}
            onUpdateQty={handleUpdateCartQty}
            onRemoveItem={handleRemoveCartItem}
            onPlaceOrder={handlePlaceOrder}
            onNavigate={navigateTo}
          />
        )}

        {view.type === 'about' && (
          <AboutView
            onNavigate={navigateTo}
            onOpenQuote={() => setQuoteModalState({ open: true })}
          />
        )}

        {view.type === 'news' && (
          <NewsView
            articleId={view.articleId}
            searchQuery={view.query}
            onNavigate={navigateTo}
          />
        )}

        {view.type === 'videos' && (
          <VideosView
            onNavigate={navigateTo}
            onPlayVideo={(vid) => setActiveVideo(vid)}
          />
        )}

        {view.type === 'payment' && <PaymentGuideView onNavigate={navigateTo} />}

        {view.type === 'contact' && <ContactView />}
      </main>

      <Footer
        onNavigate={navigateTo}
        onOpenQuote={() => setQuoteModalState({ open: true })}
      />

      {/* Quick-View Modal with Volume Pricing */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onOpenDetail={(id) => navigateTo({ type: 'product', productId: id })}
        onOpenQuote={(name) => setQuoteModalState({ open: true, product: name })}
      />

      {/* Slide-over Cart Drawer with Live Unlock Progress & Cross-Sell */}
      <CartDrawer
        isOpen={cartDrawerOpen}
        items={cart}
        onClose={() => setCartDrawerOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onAddItem={(id) => handleAddToCart(id, 1)}
        onProceedToCheckout={() => {
          setCartDrawerOpen(false);
          navigateTo({ type: 'checkout' });
        }}
        onSelectProduct={(id) => navigateTo({ type: 'product', productId: id })}
      />

      {/* Sticky Compare Bar & Technical Comparison Modal */}
      <CompareBarAndModal
        compareProducts={compareProducts}
        isOpen={compareModalOpen}
        onOpenModal={() => setCompareModalOpen(true)}
        onCloseModal={() => setCompareModalOpen(false)}
        onRemoveProduct={(id) => setCompareIds((prev) => prev.filter((x) => x !== id))}
        onClearAll={() => {
          setCompareIds([]);
          setCompareModalOpen(false);
        }}
        onSelectProduct={(id) => navigateTo({ type: 'product', productId: id })}
        onAddToCart={(id) => handleAddToCart(id, 1)}
      />

      {/* B2B Quote Request & Company Profile Modals */}
      <QuoteModal
        isOpen={quoteModalState.open}
        defaultProduct={quoteModalState.product}
        onClose={() => setQuoteModalState({ open: false })}
        onSubmitQuote={handleSaveQuote}
      />

      <CompanyProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        onOpenQuote={() => setQuoteModalState({ open: true })}
      />

      {/* Interactive Video Player Modal */}
      <VideoPlayerModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
        onSelectProduct={(id) => navigateTo({ type: 'product', productId: id })}
      />

      {/* Floating Recently Viewed + Quick Contact Channels */}
      <FloatingWidgets
        recentProducts={recentProducts}
        hasCompareBar={compareProducts.length > 0}
        onSelectProduct={(id) => navigateTo({ type: 'product', productId: id })}
        onOpenQuote={(defaultProduct) =>
          setQuoteModalState({ open: true, product: defaultProduct })
        }
      />

      {/* Mobile Native-App-Style Bottom Navigation (< md) */}
      <MobileBottomNav
        currentView={view}
        cartCount={cartSummary.totalQuantity}
        onNavigate={navigateTo}
        onOpenSearch={() => {
          setMobileSearchOpen(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenQuote={() => setQuoteModalState({ open: true })}
        onOpenCart={() => setCartDrawerOpen(true)}
      />

      {/* Subtle Action Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-5 z-50 px-4 py-2.5 rounded-xl bg-[#0B0F17] text-white text-xs font-semibold shadow-2xl flex items-center gap-2 border border-white/15"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
