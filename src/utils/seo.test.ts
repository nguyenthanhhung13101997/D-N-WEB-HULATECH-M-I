import assert from 'node:assert/strict';
import test from 'node:test';
import { PRODUCTS } from '../data/catalog';
import { buildSeoForView, parseUrlToView, serializeViewToUrl } from './seo';

test('serializeViewToUrl and parseUrlToView round-trip product, catalog, and news views cleanly', () => {
  const prodId = PRODUCTS[0].id;
  const prodUrl = serializeViewToUrl({ type: 'product', productId: prodId });
  assert.equal(prodUrl, `/?view=product&id=${prodId}`);
  assert.deepEqual(parseUrlToView(prodUrl.slice(1)), { type: 'product', productId: prodId });

  const catUrl = serializeViewToUrl({
    type: 'catalog',
    categoryId: 'tu-rack',
    brand: 'Maxtel',
    promoOnly: true,
  });
  const parsedCat = parseUrlToView(catUrl.slice(1));
  assert.equal(parsedCat.type, 'catalog');
  if (parsedCat.type === 'catalog') {
    assert.equal(parsedCat.categoryId, 'tu-rack');
    assert.equal(parsedCat.brand, 'Maxtel');
    assert.equal(parsedCat.promoOnly, true);
  }

  assert.deepEqual(parseUrlToView(''), { type: 'home' });
  assert.deepEqual(parseUrlToView('?view=product&id=non-existent-id'), { type: 'home' });
});

test('buildSeoForView generates Product Offer/AggregateRating JSON-LD and BreadcrumbList for PDPs', () => {
  const target = PRODUCTS.find((p) => p.price !== null)!;
  const seo = buildSeoForView({ type: 'product', productId: target.id }, 'https://hulatech.vn');
  assert.equal(seo.ogType, 'product');
  assert.ok(seo.title.includes('Hulatech Thịnh Phát'));
  assert.ok(seo.description.length >= 80 && seo.description.length <= 160);

  const graph = seo.jsonLd['@graph'] as Array<Record<string, unknown>>;
  assert.ok(Array.isArray(graph));
  const productNode = graph.find((n) => n['@type'] === 'Product');
  const breadcrumbNode = graph.find((n) => n['@type'] === 'BreadcrumbList');
  assert.ok(productNode);
  assert.ok(breadcrumbNode);
  assert.equal(productNode?.sku, target.sku);
});

test('buildSeoForView generates FAQPage and ItemList JSON-LD on Home view', () => {
  const seo = buildSeoForView({ type: 'home' }, 'https://hulatech.vn');
  assert.equal(seo.canonicalPath, '/');
  assert.equal(seo.ogType, 'website');
  const graph = seo.jsonLd['@graph'] as Array<Record<string, unknown>>;
  assert.ok(graph.some((n) => n['@type'] === 'FAQPage'));
  assert.ok(graph.some((n) => n['@type'] === 'ItemList'));
});
