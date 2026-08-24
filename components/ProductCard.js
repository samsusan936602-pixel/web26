'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/CartContext';
import { useToast } from '@/lib/ToastContext';

function StarRating({ rating }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = '';
  for (let i = 0; i < full; i++) stars += '★';
  if (half) stars += '☆';
  for (let i = full + (half ? 1 : 0); i < 5; i++) stars += '☆';
  return stars;
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const badge = product.tags?.includes('bestseller')
    ? <span className="product-badge">Bestseller</span>
    : product.tags?.includes('new')
    ? <span className="product-badge new">New</span>
    : product.compareAtPrice
    ? <span className="product-badge sale">Sale</span>
    : null;

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, 1);
    showToast('Added to cart!', 'success');
  };

  return (
    <Link href={`/product/${product.slug}`} className="product-card fade-in">
      {badge}
      <div className="product-card-img">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          style={{ objectFit: 'cover' }}
        />
      </div>
      <div className="product-card-body">
        <div className="product-card-cat">{product.category.replace(/-/g, ' ')}</div>
        <div className="product-card-name">{product.name}</div>
        <div className="product-card-rating">
          <span className="stars" style={{ color: 'var(--gold)' }}><StarRating rating={product.rating || 5} /></span>
          <span className="count">({product.reviews || 0})</span>
        </div>
        <div className="product-card-price">
          <span className="price">${product.price.toFixed(2)}</span>
          {product.compareAtPrice && <span className="compare-price">${product.compareAtPrice.toFixed(2)}</span>}
        </div>
        <button className="product-add-btn" onClick={handleAdd}>Add to Cart</button>
      </div>
    </Link>
  );
}
