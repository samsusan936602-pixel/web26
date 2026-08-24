'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/CartContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function CartDrawer() {
  const { cartItems, cartCount, cartTotal, cartOpen, setCartOpen, updateQty, removeFromCart } = useCart();
  const router = useRouter();

  useEffect(() => {
    if (cartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [cartOpen]);

  const shipping = cartTotal > 75 ? 0 : 7.99;
  const tax = cartTotal * 0.029;

  const handleCheckout = () => {
    setCartOpen(false);
    router.push('/checkout');
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`cart-drawer-backdrop ${cartOpen ? 'open' : ''}`}
        onClick={() => setCartOpen(false)}
      />
      {/* Drawer */}
      <aside className={`cart-drawer ${cartOpen ? 'open' : ''}`}>
        <div className="cart-drawer-header">
          <h3>Your Cart ({cartCount})</h3>
          <button className="cart-drawer-close" onClick={() => setCartOpen(false)} aria-label="Close">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-drawer-empty">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="var(--warm-beige)" strokeWidth="1.2"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            <p style={{ margin: '16px 0 4px', fontWeight: 600 }}>Your cart is empty</p>
            <p style={{ fontSize: '.85rem', color: 'var(--deep-brown-light)' }}>Add some products to get started</p>
            <Link href="/shop" className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => setCartOpen(false)}>Browse Products</Link>
          </div>
        ) : (
          <>
            <div className="cart-drawer-items">
              {cartItems.map((item, idx) => (
                <div key={idx} className="cart-drawer-item">
                  <div className="cart-drawer-item-img">
                    <Image src={item.product.images[0]} alt={item.product.name} fill sizes="72px" style={{ objectFit: 'cover' }} />
                  </div>
                  <div className="cart-drawer-item-info">
                    <div className="cart-drawer-item-name">{item.product.name}</div>
                    <div className="cart-drawer-item-price">${item.product.price.toFixed(2)}</div>
                    <div className="cart-drawer-item-controls">
                      <button onClick={() => updateQty(idx, item.qty - 1)} aria-label="Decrease">−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(idx, item.qty + 1)} aria-label="Increase">+</button>
                      <button className="cart-drawer-item-remove" onClick={() => removeFromCart(idx)} aria-label="Remove">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-drawer-footer">
              {shipping > 0 && (
                <div className="cart-drawer-shipping-bar">
                  <div className="cart-drawer-shipping-progress" style={{ width: `${Math.min(100, (cartTotal / 75) * 100)}%` }} />
                  <p>Add ${(75 - cartTotal).toFixed(2)} more for FREE shipping!</p>
                </div>
              )}
              {shipping === 0 && (
                <p style={{ fontSize: '.8rem', color: 'var(--sage-green)', fontWeight: 600, textAlign: 'center', marginBottom: 8 }}>🎉 You got FREE shipping!</p>
              )}
              <div className="cart-drawer-summary">
                <div className="cart-drawer-row"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
                <div className="cart-drawer-row"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
                <div className="cart-drawer-row"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
                <div className="cart-drawer-row cart-drawer-total"><span>Total</span><span>${(cartTotal + shipping + tax).toFixed(2)}</span></div>
              </div>
              <button className="btn btn-primary" style={{ width: '100%', marginBottom: 8 }} onClick={handleCheckout}>Checkout</button>
              <Link href="/cart" className="btn btn-ghost" style={{ width: '100%' }} onClick={() => setCartOpen(false)}>View Full Cart</Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
