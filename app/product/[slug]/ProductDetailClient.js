'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/lib/CartContext';
import { useToast } from '@/lib/ToastContext';
import ProductCard from '@/components/ProductCard';

function StarRating({ rating }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = '';
  for (let i = 0; i < full; i++) stars += '\u2605';
  if (half) stars += '\u2606';
  for (let i = full + (half ? 1 : 0); i < 5; i++) stars += '\u2606';
  return stars;
}

export default function ProductDetailClient({ product, related }) {
  const router = useRouter();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [selectedImage, setSelectedImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState({});

  if (!product) {
    return (
      <div className="not-found-page">
        <div>
          <h1>404</h1>
          <p>Product not found.</p>
          <Link href="/shop" className="btn btn-primary">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    const variant = Object.keys(selectedVariants).length ? selectedVariants : null;
    addToCart(product.id, qty, variant);
    showToast('Added to cart!', 'success');
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setTimeout(() => router.push('/checkout'), 800);
  };

  return (
    <>
      <div className="container">
        <div className="breadcrumb" style={{ paddingTop: 120, fontSize: '.8rem' }}>
          <Link href="/" style={{ color: 'var(--deep-brown-light)' }}>Home</Link>
          <span style={{ margin: '0 6px', color: 'var(--deep-brown-light)' }}>/</span>
          <Link href="/shop" style={{ color: 'var(--deep-brown-light)' }}>Shop</Link>
          <span style={{ margin: '0 6px', color: 'var(--deep-brown-light)' }}>/</span>
          <Link href={`/shop/${product.category}`} style={{ color: 'var(--deep-brown-light)' }}>{product.category.replace(/-/g, ' ')}</Link>
          <span style={{ margin: '0 6px', color: 'var(--deep-brown-light)' }}>/</span>
          <span style={{ color: 'var(--deep-brown)', fontWeight: 600 }}>{product.name}</span>
        </div>
        <div className="product-detail">
          <div className="product-gallery">
            <div className="product-main-img">
              <Image
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
                priority
              />
            </div>
            <div className="product-thumbs">
              {product.images.map((img, i) => (
                <div
                  key={i}
                  className={`product-thumb ${i === selectedImage ? 'active' : ''}`}
                  onClick={() => setSelectedImage(i)}
                >
                  <Image src={img} alt={`${product.name} ${i + 1}`} fill sizes="80px" style={{ objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>

          <div className="product-info">
            <div className="product-cat">
              {product.category.replace(/-/g, ' ')}
              {product.subcategory ? ` / ${product.subcategory.replace(/-/g, ' ')}` : ''}
            </div>
            <h1>{product.name}</h1>
            <div className="product-rating">
              <span style={{ color: 'var(--gold)' }}><StarRating rating={product.rating || 5} /></span>
              <span style={{ fontSize: '.85rem', color: 'var(--deep-brown-light)' }}>
                {product.rating || 5.0} ({product.reviews || 0} reviews)
              </span>
            </div>
            <div className="product-price">
              ${product.price.toFixed(2)}
              {product.compareAtPrice && (
                <span className="product-compare">${product.compareAtPrice.toFixed(2)}</span>
              )}
            </div>
            <div className="product-desc">
              <p>{product.description}</p>
            </div>
            {product.features && (
              <ul className="product-features">
                {product.features.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            )}
            {product.variants && product.variants.map((v, vi) => (
              <div key={vi} className="variant-selector">
                <label>{v.name}</label>
                <div className="variant-options">
                  {v.options.map((opt, oi) => (
                    <div
                      key={oi}
                      className={`variant-option ${selectedVariants[v.name] === opt ? 'active' : ''}`}
                      onClick={() => setSelectedVariants((prev) => ({ ...prev, [v.name]: opt }))}
                    >
                      {opt}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div className="qty-selector">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>{"\u2212"}</button>
              <input type="text" value={qty} readOnly />
              <button onClick={() => setQty(qty + 1)}>+</button>
            </div>
            <div className="product-actions">
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleAddToCart}>Add to Cart</button>
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={handleBuyNow}>Buy Now</button>
            </div>
            <div className="product-meta">
              <div>SKU: {product.id}</div>
              <div>Category: {product.category.replace(/-/g, ' ')}</div>
              <div>Availability: {product.stock > 0 ? 'In Stock' : 'Out of Stock'}</div>
            </div>
          </div>
        </div>
      </div>

      {product.specs && Object.keys(product.specs).length > 0 && (
        <section className="section" style={{ paddingTop: 0, paddingBottom: 60 }}>
          <div className="container">
            <div style={{ maxWidth: 800, margin: '0 auto' }}>
              <h2 style={{ marginBottom: 24, fontSize: '1.8rem' }}>Product Specifications</h2>
              <table style={{ width: '100%', borderCollapse: 'collapse', background: 'var(--white)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: '0 2px 12px var(--shadow-warm)' }}>
                <tbody>
                  {Object.entries(product.specs).map(([key, value], i) => (
                    <tr key={i} style={{ borderBottom: i < Object.keys(product.specs).length - 1 ? '1px solid var(--warm-beige)' : 'none' }}>
                      <td style={{ padding: '14px 20px', fontWeight: 600, fontSize: '.875rem', color: 'var(--deep-brown)', width: '40%', background: i % 2 === 0 ? 'var(--cream)' : 'transparent' }}>{key}</td>
                      <td style={{ padding: '14px 20px', fontSize: '.875rem', color: 'var(--deep-brown-light)' }}>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section style={{ paddingBottom: 60 }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap', padding: '32px 24px', background: 'var(--white)', borderRadius: 'var(--radius-lg)', boxShadow: '0 2px 12px var(--shadow-warm)', maxWidth: 800, margin: '0 auto' }}>
            <div style={{ textAlign: 'center' }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--soft-pink)" strokeWidth="1.5" style={{ margin: '0 auto 8px' }}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
              <div style={{ fontSize: '.8rem', fontWeight: 600 }}>Secure Payment</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--soft-pink)" strokeWidth="1.5" style={{ margin: '0 auto 8px' }}><path d="M3 7h18M3 12h18M3 17h18" /></svg>
              <div style={{ fontSize: '.8rem', fontWeight: 600 }}>7-Day Returns</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--soft-pink)" strokeWidth="1.5" style={{ margin: '0 auto 8px' }}><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
              <div style={{ fontSize: '.8rem', fontWeight: 600 }}>Free Shipping $75+</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--soft-pink)" strokeWidth="1.5" style={{ margin: '0 auto 8px' }}><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" /></svg>
              <div style={{ fontSize: '.8rem', fontWeight: 600 }}>Customer Support</div>
            </div>
          </div>
        </div>
      </section>

      {related && related.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="text-center" style={{ marginBottom: 32 }}>You May Also Like</h2>
            <div className="product-grid">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
