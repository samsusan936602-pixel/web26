'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/lib/CartContext';
import { useToast } from '@/lib/ToastContext';
import API from '@/lib/api';

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { showToast } = useToast();
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [loading, setLoading] = useState(false);

  if (cartItems.length === 0) {
    return (
      <section className="cart-page">
        <div className="container">
          <h1 style={{ marginBottom: 32 }}>Checkout</h1>
          <div className="cart-empty">
            <h3>Your cart is empty</h3>
            <p>Add some products before checking out.</p>
            <Link href="/shop" className="btn btn-primary" style={{ marginTop: 20 }}>Browse Products</Link>
          </div>
        </div>
      </section>
    );
  }

  const shipping = cartTotal > 75 ? 0 : 7.99;
  const tax = cartTotal * 0.029;
  const total = cartTotal + shipping + tax;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email');
    if (!email) { showToast('Please enter your email'); return; }
    const orderData = {
      email,
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      address: formData.get('address'),
      city: formData.get('city'),
      state: formData.get('state'),
      zip: formData.get('zip'),
      paymentMethod,
      items: cartItems,
      total,
    };
    setLoading(true);
    const res = await API.checkout(orderData);
    if (res.success) {
      clearCart();
      // Save order data for confirmation page
      sessionStorage.setItem('ca_last_order', JSON.stringify({
        orderId: res.orderId,
        email,
        items: cartItems,
        total,
      }));
      showToast(`Order placed! Order #${res.orderId}`, 'success');
      setTimeout(() => router.push('/order-confirmation'), 800);
    }
    setLoading(false);
  };

  return (
    <section className="checkout-page">
      <div className="container">
        <h1 style={{ marginBottom: 32 }}>Checkout</h1>
        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handlePlaceOrder}>
            <div className="checkout-step">
              <h3><span className="step-num">1</span> Contact Information</h3>
              <div className="form-grid">
                <div className="form-group"><label>Email</label><input type="email" name="email" placeholder="your@email.com" required /></div>
                <div className="form-group"><label>Phone</label><input type="tel" name="phone" placeholder="(555) 123-4567" /></div>
              </div>
            </div>
            <div className="checkout-step">
              <h3><span className="step-num">2</span> Shipping Address</h3>
              <div className="form-grid">
                <div className="form-group"><label>First Name</label><input type="text" name="firstName" placeholder="Jane" required /></div>
                <div className="form-group"><label>Last Name</label><input type="text" name="lastName" placeholder="Doe" required /></div>
                <div className="form-group full"><label>Address</label><input type="text" name="address" placeholder="123 Main St" required /></div>
                <div className="form-group"><label>City</label><input type="text" name="city" placeholder="Denver" required /></div>
                <div className="form-group"><label>State</label><select name="state"><option value="">Select...</option><option>Alabama</option><option>Alaska</option><option>Arizona</option><option>Arkansas</option><option>California</option><option>Colorado</option><option>Connecticut</option><option>Delaware</option><option>Florida</option><option>Georgia</option><option>Hawaii</option><option>Idaho</option><option>Illinois</option><option>Indiana</option><option>Iowa</option><option>Kansas</option><option>Kentucky</option><option>Louisiana</option><option>Maine</option><option>Maryland</option><option>Massachusetts</option><option>Michigan</option><option>Minnesota</option><option>Mississippi</option><option>Missouri</option><option>Montana</option><option>Nebraska</option><option>Nevada</option><option>New Hampshire</option><option>New Jersey</option><option>New Mexico</option><option>New York</option><option>North Carolina</option><option>North Dakota</option><option>Ohio</option><option>Oklahoma</option><option>Oregon</option><option>Pennsylvania</option><option>Rhode Island</option><option>South Carolina</option><option>South Dakota</option><option>Tennessee</option><option>Texas</option><option>Utah</option><option>Vermont</option><option>Virginia</option><option>Washington</option><option>West Virginia</option><option>Wisconsin</option><option>Wyoming</option><option>District of Columbia</option><option>Puerto Rico</option><option>Guam</option><option>U.S. Virgin Islands</option></select></div>
                <div className="form-group"><label>ZIP Code</label><input type="text" name="zip" placeholder="80203" required /></div>
                <div className="form-group"><label>Country</label><select><option>United States</option></select></div>
              </div>
            </div>
            <div className="checkout-step">
              <h3><span className="step-num">3</span> Shipping Method</h3>
              <div className="form-group">
                <label className="payment-method active" style={{ display: 'flex', justifyContent: 'space-between', cursor: 'pointer' }}>
                  <span>Standard Shipping (5-7 business days)</span>
                  <span style={{ fontWeight: 700 }}>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </label>
              </div>
            </div>
            <div className="checkout-step">
              <h3><span className="step-num">4</span> Payment Method</h3>
              <div className="payment-methods" style={{ marginBottom: 16 }}>
                <div className={`payment-method ${paymentMethod === 'card' ? 'active' : ''}`} onClick={() => setPaymentMethod('card')}>
                  <svg viewBox="0 0 48 32" width="36"><rect width="48" height="32" rx="4" fill="#fff" stroke="#ccc" /><path d="M20 10l-4 12h-3l-2-9H8l2 12h4l1-2 1 2h3z" fill="#1A1F71" /></svg>
                  <span>Credit Card</span>
                </div>
                <div className={`payment-method ${paymentMethod === 'paypal' ? 'active' : ''}`} onClick={() => setPaymentMethod('paypal')}>
                  <svg viewBox="0 0 48 32" width="36"><rect width="48" height="32" rx="4" fill="#fff" stroke="#ccc" /><path d="M14 10h4.5c2.5 0 4 1.5 3.5 4l-.5 4h-2l.5-4c.2-1.5-.5-2-1.5-2h-1.8l-.8 6H12l2-8z" fill="#003087" /></svg>
                  <span>PayPal</span>
                </div>
                <div className={`payment-method ${paymentMethod === 'apple' ? 'active' : ''}`} onClick={() => setPaymentMethod('apple')}>
                  <svg viewBox="0 0 48 32" width="36"><rect width="48" height="32" rx="4" fill="#000" /><path d="M22 10v12h3v-4h2c2 0 3.5-1.3 3.5-3.3S29 10 27 10z" fill="#fff" /></svg>
                  <span>Apple Pay</span>
                </div>
              </div>
              {paymentMethod === 'card' && (
                <div className="form-grid">
                  <div className="form-group full"><label>Card Number</label><input type="text" placeholder="1234 5678 9012 3456" /></div>
                  <div className="form-group"><label>Expiry Date</label><input type="text" placeholder="MM / YY" /></div>
                  <div className="form-group"><label>CVC</label><input type="text" placeholder="123" /></div>
                  <div className="form-group full"><label>Name on Card</label><input type="text" placeholder="Jane Doe" /></div>
                </div>
              )}
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>{loading ? 'Processing...' : `Place Order — $${total.toFixed(2)}`}</button>
          </form>
          <div className="cart-summary">
            <h3>Order Summary</h3>
            {cartItems.map((item, i) => (
              <div key={i} className="cart-summary-row">
                <span>{item.product.name} × {item.qty}</span>
                <span>${(item.product.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
            <div className="cart-summary-row"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
            <div className="cart-summary-row"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
            <div className="cart-summary-row"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
            <div className="cart-summary-row total"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
