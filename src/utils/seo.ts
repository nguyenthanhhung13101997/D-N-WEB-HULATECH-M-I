import { ARTICLES, CATEGORIES, COMPANY_INFO, PRODUCTS } from '../data/catalog';
import { ENTERPRISE_FAQS } from '../data/croData';
import type { AppView, Product } from '../types/store';

export interface SeoPayload {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'product' | 'article';
  jsonLd: Record<string, unknown>;
}

const BASE_BRAND = 'Hulatech Thịnh Phát';

/**
 * Pure serializer: maps any AppView to a clean crawlable relative URL path + query string.
 */
export function serializeViewToUrl(view: AppView): string {
  const params = new URLSearchParams();
  switch (view.type) {
    case 'home':
      return '/';
    case 'catalog':
      params.set('view', 'catalog');
      if (view.categoryId) params.set('category', view.categoryId);
      if (view.subcategoryId) params.set('sub', view.subcategoryId);
      if (view.brand) params.set('brand', view.brand);
      if (view.query) params.set('q', view.query);
      if (view.promoOnly) params.set('promo', '1');
      return `/?${params.toString()}`;
    case 'product':
      params.set('view', 'product');
      params.set('id', view.productId);
      return `/?${params.toString()}`;
    case 'news':
      params.set('view', 'news');
      if (view.articleId) params.set('article', view.articleId);
      if (view.query) params.set('q', view.query);
      return `/?${params.toString()}`;
    case 'videos':
      return '/?view=videos';
    case 'about':
      return '/?view=about';
    case 'payment':
      return '/?view=payment';
    case 'contact':
      return '/?view=contact';
    case 'checkout':
      return '/?view=checkout';
  }
}

/**
 * Pure parser: restores AppView from window.location.search for deep-linking & browser back/forward.
 */
export function parseUrlToView(search: string): AppView {
  const params = new URLSearchParams(search);
  const viewType = params.get('view');
  if (!viewType) return { type: 'home' };

  switch (viewType) {
    case 'catalog':
      return {
        type: 'catalog',
        categoryId: params.get('category') || undefined,
        subcategoryId: params.get('sub') || undefined,
        brand: params.get('brand') || undefined,
        query: params.get('q') || undefined,
        promoOnly: params.get('promo') === '1' || undefined,
      };
    case 'product': {
      const id = params.get('id');
      if (id && PRODUCTS.some((p) => p.id === id)) {
        return { type: 'product', productId: id };
      }
      return { type: 'home' };
    }
    case 'news':
      return {
        type: 'news',
        articleId: params.get('article') || undefined,
        query: params.get('q') || undefined,
      };
    case 'videos':
      return { type: 'videos' };
    case 'about':
      return { type: 'about' };
    case 'payment':
      return { type: 'payment' };
    case 'contact':
      return { type: 'contact' };
    case 'checkout':
      return { type: 'checkout' };
    default:
      return { type: 'home' };
  }
}

function buildBreadcrumbList(origin: string, items: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: it.name,
      item: `${origin}${it.path}`,
    })),
  };
}

function buildProductSchema(origin: string, product: Product) {
  const url = `${origin}${serializeViewToUrl({ type: 'product', productId: product.id })}`;
  return {
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    mpn: product.sku,
    description: product.shortSummary,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'VND',
      price: product.price !== null ? String(product.price) : '0',
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/PreOrder',
      seller: {
        '@type': 'Organization',
        name: COMPANY_INFO.companyName,
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating.toFixed(1),
      reviewCount: String(Math.max(1, product.reviewCount)),
      bestRating: '5',
      worstRating: '1',
    },
  };
}

/**
 * Pure SEO builder producing title, meta description, canonical path, OG type, and Schema.org JSON-LD.
 */
export function buildSeoForView(view: AppView, origin = 'https://hulatech.vn'): SeoPayload {
  const canonicalPath = serializeViewToUrl(view);

  if (view.type === 'product') {
    const product = PRODUCTS.find((p) => p.id === view.productId) || PRODUCTS[0];
    const category = CATEGORIES.find((c) => c.id === product.categoryId);
    const shortName = product.name.length > 44 ? `${product.name.slice(0, 41)}...` : product.name;
    const title = `${shortName} | ${BASE_BRAND}`;
    const description = `Mua ${product.name} (${product.sku}) chính hãng ${product.brand} tại Hulatech. Đầy đủ CO/CQ, VAT, chiết khấu đến 8% theo số lượng, giao hỏa tốc Hà Nội.`;

    return {
      title,
      description: description.slice(0, 160),
      canonicalPath,
      ogType: 'product',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          buildProductSchema(origin, product),
          buildBreadcrumbList(origin, [
            { name: 'Trang chủ', path: '/' },
            ...(category
              ? [
                  {
                    name: category.name,
                    path: serializeViewToUrl({ type: 'catalog', categoryId: category.id }),
                  },
                ]
              : []),
            { name: product.name, path: canonicalPath },
          ]),
        ],
      },
    };
  }

  if (view.type === 'catalog') {
    const cat = CATEGORIES.find((c) => c.id === view.categoryId);
    const label =
      view.title ||
      cat?.name ||
      (view.brand ? `Thiết bị ${view.brand} chính hãng` : 'Danh mục Thiết bị Mạng & Viễn Thông');
    const title = `${label} | ${BASE_BRAND}`;
    const description = `Tổng hợp ${label.toLowerCase()} chính hãng CommScope, Cisco, Maxtel, Huawei tại Hulatech Thịnh Phát. Giá kho, CO/CQ & VAT đầy đủ, báo giá dự án 15 phút.`;

    const matched = PRODUCTS.filter((p) =>
      view.categoryId ? p.categoryId === view.categoryId : true
    ).slice(0, 8);

    return {
      title: title.slice(0, 68),
      description: description.slice(0, 160),
      canonicalPath,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: label,
            url: `${origin}${canonicalPath}`,
            description: description.slice(0, 160),
          },
          {
            '@type': 'ItemList',
            itemListElement: matched.map((p, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              url: `${origin}${serializeViewToUrl({ type: 'product', productId: p.id })}`,
              name: p.name,
            })),
          },
          buildBreadcrumbList(origin, [
            { name: 'Trang chủ', path: '/' },
            { name: label, path: canonicalPath },
          ]),
        ],
      },
    };
  }

  if (view.type === 'news') {
    const art = view.articleId ? ARTICLES.find((a) => a.id === view.articleId) : null;
    if (art) {
      return {
        title: `${art.title.slice(0, 44)} | ${BASE_BRAND}`,
        description: art.excerpt.slice(0, 160),
        canonicalPath,
        ogType: 'article',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Article',
              headline: art.title,
              description: art.excerpt,
              datePublished: art.date,
              author: { '@type': 'Organization', name: COMPANY_INFO.companyName },
              publisher: { '@type': 'Organization', name: COMPANY_INFO.companyName },
            },
            buildBreadcrumbList(origin, [
              { name: 'Trang chủ', path: '/' },
              { name: 'Tin tức kỹ thuật', path: '/?view=news' },
              { name: art.title, path: canonicalPath },
            ]),
          ],
        },
      };
    }
    return {
      title: `Tin Tức Hạ Tầng Mạng & Giải Pháp ELV | ${BASE_BRAND}`,
      description:
        'Kiến thức hạ tầng mạng, hướng dẫn chọn cáp đồng Cat6 chuẩn Fluke, triển khai tủ Rack, Switch PoE và giải pháp camera CCTV từ kỹ sư Hulatech Thịnh Phát.',
      canonicalPath,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList(origin, [
            { name: 'Trang chủ', path: '/' },
            { name: 'Tin tức kỹ thuật', path: '/?view=news' },
          ]),
        ],
      },
    };
  }

  if (view.type === 'videos') {
    return {
      title: `Video Review Thiết Bị Mạng & Tủ Rack | ${BASE_BRAND}`,
      description:
        'Xem video đập hộp, kiểm tra lõi đồng cáp CommScope, tủ Rack Maxtel và Switch PoE Cisco thực tế tại kho hàng Hulatech Thịnh Phát.',
      canonicalPath,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList(origin, [
            { name: 'Trang chủ', path: '/' },
            { name: 'Video Review', path: '/?view=videos' },
          ]),
        ],
      },
    };
  }

  if (view.type === 'about') {
    return {
      title: `Giới Thiệu Công Ty TNHH ${BASE_BRAND} (MST 0111581166)`,
      description:
        'Hồ sơ năng lực Hulatech Thịnh Phát – Nhà phân phối thiết bị mạng, viễn thông, điện nhẹ chính hãng với 12.400+ dự án bàn giao toàn quốc.',
      canonicalPath,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList(origin, [
            { name: 'Trang chủ', path: '/' },
            { name: 'Giới thiệu', path: '/?view=about' },
          ]),
        ],
      },
    };
  }

  if (view.type === 'payment') {
    return {
      title: `Hướng Dẫn Thanh Toán, Xuất VAT & CO/CQ | ${BASE_BRAND}`,
      description:
        'Hướng dẫn thanh toán chuyển khoản công ty, COD, hợp đồng dự án B2B, xuất hóa đơn GTGT điện tử và giao hàng hỏa tốc tại Hulatech Thịnh Phát.',
      canonicalPath,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList(origin, [
            { name: 'Trang chủ', path: '/' },
            { name: 'Hướng dẫn thanh toán', path: '/?view=payment' },
          ]),
        ],
      },
    };
  }

  if (view.type === 'contact') {
    return {
      title: `Liên Hệ & Kho Hàng Hà Nội – Hotline 0973 464 486 | Hulatech`,
      description:
        'Liên hệ phòng kinh doanh dự án Hulatech Thịnh Phát tại Hà Nội. Hotline 0973 464 486, Zalo 0925 020 668, hỗ trợ báo giá vật tư trong 15 phút.',
      canonicalPath,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList(origin, [
            { name: 'Trang chủ', path: '/' },
            { name: 'Liên hệ', path: '/?view=contact' },
          ]),
        ],
      },
    };
  }

  if (view.type === 'checkout') {
    return {
      title: `Giỏ Hàng & Thanh Toán Doanh Nghiệp | ${BASE_BRAND}`,
      description:
        'Hoàn tất đặt hàng thiết bị mạng chính hãng tại Hulatech với chiết khấu số lượng tự động đến 8%, mã ưu đãi B2B và hỗ trợ xuất hóa đơn VAT.',
      canonicalPath,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList(origin, [
            { name: 'Trang chủ', path: '/' },
            { name: 'Thanh toán', path: '/?view=checkout' },
          ]),
        ],
      },
    };
  }

  // Home default: rich ItemList + FAQPage structured data
  return {
    title: 'Hulatech Thịnh Phát – Thiết Bị Mạng, Cáp & Tủ Rack Chính Hãng',
    description:
      'Hulatech Thịnh Phát phân phối cáp mạng CommScope, Switch PoE Cisco, tủ Rack Maxtel và thiết bị quang chính hãng. Báo giá 15 phút, CO/CQ & VAT đầy đủ.',
    canonicalPath: '/',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ItemList',
          name: 'Thiết bị hạ tầng mạng bán chạy tại Hulatech Thịnh Phát',
          itemListElement: PRODUCTS.slice(0, 8).map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: `${origin}${serializeViewToUrl({ type: 'product', productId: p.id })}`,
            name: p.name,
          })),
        },
        {
          '@type': 'FAQPage',
          mainEntity: ENTERPRISE_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    },
  };
}

/**
 * Applies computed SEO metadata & JSON-LD structured data to document.head in browser contexts.
 */
export function applySeoToDocument(payload: SeoPayload): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const fullUrl = `${window.location.origin}${payload.canonicalPath}`;
  document.title = payload.title;

  const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
    let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute(attr, key);
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', content);
  };

  upsertMeta('name', 'description', payload.description);
  upsertMeta('property', 'og:title', payload.title);
  upsertMeta('property', 'og:description', payload.description);
  upsertMeta('property', 'og:type', payload.ogType);
  upsertMeta('property', 'og:url', fullUrl);
  upsertMeta('name', 'twitter:title', payload.title);
  upsertMeta('name', 'twitter:description', payload.description);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', fullUrl);

  let script = document.getElementById('hulatech-dynamic-jsonld');
  if (!script) {
    script = document.createElement('script');
    script.id = 'hulatech-dynamic-jsonld';
    script.setAttribute('type', 'application/ld+json');
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload.jsonLd);
}
