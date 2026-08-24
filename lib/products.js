import productsData from '@/public/products.json';

export const products = productsData;

export function getAllProducts() {
  return products;
}

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug) || null;
}

export function getProductsByCategory(category) {
  return products.filter((p) => p.category === category);
}

export function getProductsByTag(tag) {
  return products.filter((p) => p.tags?.includes(tag));
}

export function getBestsellers(limit = 8) {
  return getProductsByTag('bestseller').slice(0, limit);
}

export function getRelatedProducts(currentProduct, limit = 4) {
  if (!currentProduct) return [];
  return products
    .filter((p) => p.category === currentProduct.category && p.id !== currentProduct.id)
    .slice(0, limit);
}

export function searchProducts(query) {
  const q = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.description?.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      JSON.stringify(p.specs || {}).toLowerCase().includes(q)
  );
}

export function sortProducts(items, sort) {
  const sorted = [...items];
  if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
  if (sort === 'rating') sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  if (sort === 'newest') sorted.sort((a, b) => b.id.localeCompare(a.id));
  return sorted;
}

export const categories = [
  { slug: 'starter-kits', name: 'Starter Kits', href: '/shop/starter-kits', desc: 'Everything beginners need to start making candles' },
  { slug: 'molds', name: 'Candle Molds', href: '/shop/molds', desc: 'Silicone, geometric & sculptural molds for unique shapes' },
  { slug: 'tools', name: 'Tools', href: '/shop/tools', desc: 'Pouring, mixing, wick tools for professional results' },
  { slug: 'workspace', name: 'Workspace', href: '/shop/workspace', desc: 'Build your candle studio with organizers and accessories' },
  { slug: 'business', name: 'Business Supplies', href: '/shop/business', desc: 'Packaging, labels & tools for Etsy sellers' },
];
