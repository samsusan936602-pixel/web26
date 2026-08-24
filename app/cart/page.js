'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/CartContext';

export default function CartPage() {
  const { cartItems, cartTotal, updateQty, removeFromCart } = useCart();

  const shipping = cartTotal > 75 ? 0 : 7.99;
  const tax = cartTotal * 0.029;
  const total = cartTotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <section className="cart-page">
        <div className="container">
          <h1 style={{ marginBottom: 32 }}>Shopping Cart</h1>
          <div className="cart-empty">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            <h3>Your cart is empty</h3>
            <p>Discover our candle making tools and kits</p>
            <Link href="/shop" className="btn btn-primary" style={{ marginTop: 20 }}>Start Shopping</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="container">
        <h1 style={{ marginBottom: 32 }}>Shopping Cart</h1>
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item, idx) => (
              <div key={idx} className="cart-item">
                <div className="cart-item-img">
                  <Image src={item.product.images[0]} alt={item.product.name} fill sizes="80px" style={{ objectFit: 'cover' }} />
                </div>
                <div>
                  <div className="cart-item-name">{item.product.name}</div>
                  <div className="cart-item-cat">{item.product.category.replace(/-/g, ' ')}</div>
                  {item.variant && (
                    <div className="cart-item-cat">
                      {Object.entries(item.variant).map(([k, v]) => `${k}: ${v}`).join(', ')}
                    </div>
                  )}
                </div>
                <div className="qty-selector" style={{ width: 'auto' }}>
                  <button onClick={() => updateQty(idx, item.qty - 1)} aria-label={`Decrease quantity of ${item.product.name}`}>−</button>
                  <input type="text" value={item.qty} readOnly style={{ width: 36, border: 'none' }} aria-label={`Quantity of ${item.product.name}`} />
                  <button onClick={() => updateQty(idx, item.qty + 1)} aria-label={`Increase quantity of ${item.product.name}`}>+</button>
                </div>
                <div className="cart-item-price">${(item.product.price * item.qty).toFixed(2)}</div>
                <button className="cart-item-remove" onClick={() => removeFromCart(idx)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="cart-summary-row"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
            <div className="cart-summary-row"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
            <div className="cart-summary-row"><span>Est. Tax</span><span>${tax.toFixed(2)}</span></div>
            <div className="cart-summary-row total"><span>Total</span><span>${total.toFixed(2)}</span></div>
            <Link href="/checkout" className="btn btn-primary" style={{ width: '100%', marginTop: 16 }}>Proceed to Checkout</Link>
            <Link href="/shop" className="btn btn-ghost" style={{ width: '100%' }}>Continue Shopping</Link>
            {shipping > 0 && (
              <p style={{ textAlign: 'center', fontSize: '.8rem', color: 'var(--deep-brown-light)', marginTop: 12 }}>
                Add ${(75 - cartTotal).toFixed(2)} more for FREE shipping
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
