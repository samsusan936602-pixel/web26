'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function OrderConfirmationPage() {
  const router = useRouter();
  const [orderData, setOrderData] = useState(null);

  useEffect(() => {
    const data = sessionStorage.getItem('ca_last_order');
    if (data) {
      setOrderData(JSON.parse(data));
      sessionStorage.removeItem('ca_last_order');
    } else {
      // No order data, redirect home after 3s
      const t = setTimeout(() => router.push('/'), 3000);
      return () => clearTimeout(t);
    }
  }, [router]);

  if (!orderData) {
    return (
      <section className="cart-page">
        <div className="container" style={{ maxWidth: 600, textAlign: 'center' }}>
          <div style={{ padding: '60px 20px' }}>
            <div style={{ fontSize: '3rem', marginBottom: 16 }}>🕯️</div>
            <h1 style={{ marginBottom: 8 }}>Thank You!</h1>
            <p style={{ color: 'var(--deep-brown-light)' }}>Redirecting you home...</p>
          </div>
        </div>
      </section>
    );
  }

  const { orderId, email, items, total } = orderData;

  return (
    <section className="cart-page">
      <div className="container" style={{ maxWidth: 700 }}>
        {/* Success Header */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%', background: 'var(--sage-green)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px',
          }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M5 13l4 4L19 7" /></svg>
          </div>
          <h1 style={{ marginBottom: 8 }}>Order Confirmed!</h1>
          <p style={{ color: 'var(--deep-brown-light)', fontSize: '1.1rem' }}>
            Thank you for your purchase. A confirmation email has been sent to <strong>{email}</strong>
          </p>
        </div>

        {/* Order Details */}
        <div className="cart-items" style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid var(--warm-beige)' }}>
            <div>
              <div style={{ fontSize: '.8rem', color: 'var(--deep-brown-light)' }}>Order Number</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--deep-brown)' }}>{orderId}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '.8rem', color: 'var(--deep-brown-light)' }}>Order Total</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--soft-pink-dark)' }}>${total.toFixed(2)}</div>
            </div>
          </div>
          <h3 style={{ marginBottom: 16 }}>Order Summary</h3>
          {items && items.map((item, i) => (
            <div key={i} className="cart-summary-row">
              <span>{item.product.name} × {item.qty}</span>
              <span>${(item.product.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
        </div>

        {/* What's Next */}
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 32, boxShadow: '0 2px 12px var(--shadow-warm)', marginBottom: 24 }}>
          <h3 style={{ marginBottom: 16, fontSize: '1.2rem' }}>What Happens Next?</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ minWidth: 28, height: 28, borderRadius: '50%', background: 'var(--soft-pink)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.8rem', fontWeight: 700 }}>1</div>
              <div><strong>Order Processing</strong><br /><span style={{ fontSize: '.85rem', color: 'var(--deep-brown-light)' }}>Your order is being prepared (1-2 business days)</span></div>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ minWidth: 28, height: 28, borderRadius: '50%', background: 'var(--soft-pink)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.8rem', fontWeight: 700 }}>2</div>
              <div><strong>Shipping</strong><br /><span style={{ fontSize: '.85rem', color: 'var(--deep-brown-light)' }}>You'll receive a tracking number via email once shipped</span></div>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ minWidth: 28, height: 28, borderRadius: '50%', background: 'var(--soft-pink)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.8rem', fontWeight: 700 }}>3</div>
              <div><strong>Delivery</strong><br /><span style={{ fontSize: '.85rem', color: 'var(--deep-brown-light)' }}>Standard shipping: 5-7 business days</span></div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link href="/shop" className="btn btn-primary">Continue Shopping</Link>
          <Link href="/account/dashboard" className="btn btn-outline">View My Orders</Link>
        </div>

        {/* Support */}
        <p style={{ textAlign: 'center', marginTop: 32, fontSize: '.85rem', color: 'var(--deep-brown-light)' }}>
          Questions? <Link href="/policies/contact" style={{ color: 'var(--soft-pink-dark)' }}>Contact us</Link> — we're here to help!
        </p>
      </div>
    </section>
  );
}
