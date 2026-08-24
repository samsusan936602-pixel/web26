'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { getProductsByCategory, sortProducts } from '@/lib/products';

export default function CategoryPage({ category, title, description }) {
  const [sort, setSort] = useState('');
  const [priceFilter, setPriceFilter] = useState(null);
  const [tagFilter, setTagFilter] = useState(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const allItems = useMemo(() => getProductsByCategory(category), [category]);

  const filtered = useMemo(() => {
    let items = [...allItems];
    if (priceFilter) items = items.filter((p) => p.price >= priceFilter[0] && p.price <= priceFilter[1]);
    if (tagFilter === 'sale') items = items.filter((p) => p.compareAtPrice);
    else if (tagFilter) items = items.filter((p) => p.tags?.includes(tagFilter));
    if (sort) items = sortProducts(items, sort);
    return items;
  }, [allItems, sort, priceFilter, tagFilter]);

  const hasActiveFilters = priceFilter || tagFilter || sort;

  const clearAllFilters = () => {
    setPriceFilter(null);
    setTagFilter(null);
    setSort('');
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span>
            <Link href="/shop">Shop</Link> <span>/</span>
            <span>{title}</span>
          </div>
        </div>
      </section>
      <section className="container" style={{ paddingBottom: 80 }}>
        <button className="mobile-filter-toggle" onClick={() => setMobileFilterOpen(!mobileFilterOpen)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
          Filters & Sort
        </button>
        <div className="shop-layout">
          <aside className={`shop-sidebar ${mobileFilterOpen ? 'mobile-open' : ''}`}>
            {hasActiveFilters && (
              <button className="btn btn-ghost clear-filters-btn" onClick={clearAllFilters} style={{ width: '100%', marginBottom: 16, fontSize: '.8rem' }}>
                ✕ Clear All Filters
              </button>
            )}
            <h4>Price Range</h4>
            <ul>
              <li><Link href="#" onClick={(e) => { e.preventDefault(); setPriceFilter([0, 30]); setTagFilter(null); }} className={priceFilter && priceFilter[0] === 0 ? 'active' : ''}>Under $30</Link></li>
              <li><Link href="#" onClick={(e) => { e.preventDefault(); setPriceFilter([30, 60]); setTagFilter(null); }} className={priceFilter && priceFilter[0] === 30 ? 'active' : ''}>$30 - $60</Link></li>
              <li><Link href="#" onClick={(e) => { e.preventDefault(); setPriceFilter([60, 100]); setTagFilter(null); }} className={priceFilter && priceFilter[0] === 60 ? 'active' : ''}>$60 - $100</Link></li>
              <li><Link href="#" onClick={(e) => { e.preventDefault(); setPriceFilter([100, 9999]); setTagFilter(null); }} className={priceFilter && priceFilter[0] === 100 ? 'active' : ''}>$100+</Link></li>
            </ul>
            <h4>Tags</h4>
            <ul>
              <li><Link href="#" onClick={(e) => { e.preventDefault(); setTagFilter('bestseller'); setPriceFilter(null); }} className={tagFilter === 'bestseller' ? 'active' : ''}>Bestsellers</Link></li>
              <li><Link href="#" onClick={(e) => { e.preventDefault(); setTagFilter('new'); setPriceFilter(null); }} className={tagFilter === 'new' ? 'active' : ''}>New Arrivals</Link></li>
              <li><Link href="#" onClick={(e) => { e.preventDefault(); setTagFilter('sale'); setPriceFilter(null); }} className={tagFilter === 'sale' ? 'active' : ''}>On Sale</Link></li>
            </ul>
          </aside>
          <div>
            <div className="shop-toolbar">
              <span className="result-count">{filtered.length} products{hasActiveFilters ? ' · filtered' : ''}</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="">Sort by</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="newest">Newest</option>
              </select>
            </div>
            <div className="product-grid">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
            {filtered.length === 0 && (
              <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                <p style={{ fontSize: '1.1rem', color: 'var(--deep-brown-light)' }}>No products found</p>
                <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={clearAllFilters}>Clear Filters</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
