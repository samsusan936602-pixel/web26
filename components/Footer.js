'use client';
import Link from 'next/link';
import { useToast } from '@/lib/ToastContext';
import API from '@/lib/api';

const VisaIcon = () => (
  <svg viewBox="0 0 48 32" role="img" aria-label="Visa"><rect width="48" height="32" rx="4" fill="#fff" /><path d="M20 10l-4 12h-3l-2-9c-.1-.5-.2-.7-.6-.9-.6-.3-1.6-.6-2.5-.8v-.3h4c.5 0 .9.3 1 .9l.9 5 2.2-5.9H20z" fill="#1A1F71" /><path d="M30 18c0-3-4-3.2-4-4.5 0-.4.4-.8 1.3-.8.7 0 1.5.1 2.3.5l.4-2c-.8-.3-1.7-.4-2.7-.4-2.7 0-4.6 1.4-4.6 3.5 0 1.5 1.4 2.4 2.4 2.9 1.1.5 1.4.8 1.4 1.3 0 .7-.8 1-1.6 1-1.1 0-2.1-.3-2.8-.6l-.4 2.1c.7.3 1.9.5 3.1.5 2.9 0 4.8-1.4 4.8-3.6zM37.5 22h2.6L38 10h-2.4c-.5 0-.9.3-1.1.7L31.3 22h3l.6-1.6h3.7l.3 1.6zm-3.2-3.8l1.5-4.2.9 4.2h-2.4zM27.8 10l-2.3 12h-2.8l2.3-12h2.8z" fill="#1A1F71" /></svg>
);
const MastercardIcon = () => (
  <svg viewBox="0 0 48 32" role="img" aria-label="Mastercard"><rect width="48" height="32" rx="4" fill="#fff" /><circle cx="19" cy="16" r="7" fill="#EB001B" /><circle cx="29" cy="16" r="7" fill="#F79E1B" /><path d="M24 10.5a7 7 0 000 11 7 7 0 000-11z" fill="#FF5F00" /></svg>
);
const AmexIcon = () => (
  <svg viewBox="0 0 48 32" role="img" aria-label="American Express"><rect width="48" height="32" rx="4" fill="#1F72CD" /><path d="M10 12.5L8 16.5h3l1-2 1 2h3l-2-4 2-4h-3l-1 2-1-2H8l2 4z" fill="#fff" /></svg>
);
const PayPalIcon = () => (
  <svg viewBox="0 0 48 32" role="img" aria-label="PayPal"><rect width="48" height="32" rx="4" fill="#fff" /><path d="M14 10h4.5c2.5 0 4 1.5 3.5 4-.5 2.5-2.5 4-5 4h-2l-.5 4H12l2-12z" fill="#003087" /><path d="M22 10h4.5c2.5 0 4 1.5 3.5 4-.5 2.5-2.5 4-5 4h-2l-.5 4H20l2-12z" fill="#009CDE" /></svg>
);
const ApplePayIcon = () => (
  <svg viewBox="0 0 48 32" role="img" aria-label="Apple Pay"><rect width="48" height="32" rx="4" fill="#000" /><path d="M22 10v12h3v-4h2c2 0 3.5-1.3 3.5-3.3S29 10 27 10z" fill="#fff" /></svg>
);
const GooglePayIcon = () => (
  <svg viewBox="0 0 48 32" role="img" aria-label="Google Pay"><rect width="48" height="32" rx="4" fill="#fff" /><circle cx="12" cy="16" r="3" fill="#4285F4" /><circle cx="9" cy="13" r="3" fill="#EA4335" /><circle cx="9" cy="19" r="3" fill="#FBBC04" /></svg>
);
const DiscoverIcon = () => (
  <svg viewBox="0 0 48 32" role="img" aria-label="Discover"><rect width="48" height="32" rx="4" fill="#fff" /><circle cx="20" cy="16" r="4" fill="#FF6000" /></svg>
);
const ShopifyIcon = () => (
  <svg viewBox="0 0 48 32" role="img" aria-label="Shopify"><rect width="48" height="32" rx="4" fill="#95BF47" /><path d="M20 9l-3 1v13l3 .5V9z" fill="#fff" /></svg>
);

const paymentIcons = [VisaIcon, MastercardIcon, AmexIcon, PayPalIcon, ApplePayIcon, GooglePayIcon, DiscoverIcon, ShopifyIcon];

export default function Footer() {
  const { showToast } = useToast();

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const res = await API.subscribe(email);
    if (res.success) {
      showToast('Subscribed! Check your inbox for 10% off.', 'success');
      e.target.reset();
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>Candle Atelier</h3>
            <p>Create candles. Create moments. Premium candle making supplies &amp; tools for creative makers, DIY enthusiasts, and handmade entrepreneurs.</p>
          </div>
          <div className="footer-col"><h4>Shop</h4><ul><li><Link href="/shop/starter-kits">Starter Kits</Link></li><li><Link href="/shop/molds">Candle Molds</Link></li><li><Link href="/shop/tools">Tools</Link></li><li><Link href="/shop/workspace">Workspace</Link></li><li><Link href="/shop/business">Business Supplies</Link></li><li><Link href="/shop">All Products</Link></li></ul></div>
          <div className="footer-col"><h4>Company</h4><ul><li><Link href="/about">About Us</Link></li><li><Link href="/learn">Learn</Link></li><li><Link href="/community">Community</Link></li><li><Link href="/policies/contact">Contact</Link></li></ul></div>
          <div className="footer-col"><h4>Support</h4><ul><li><Link href="/policies/shipping">Shipping</Link></li><li><Link href="/policies/refund">Returns (7 Days)</Link></li><li><Link href="/policies/privacy">Privacy Policy</Link></li><li><Link href="/policies/terms">Terms of Service</Link></li><li><Link href="/policies/cookies">Cookie Policy</Link></li><li><Link href="/policies/accessibility">Accessibility</Link></li><li><Link href="/policies/safety">Product Safety</Link></li><li><Link href="/policies/faq">FAQ</Link></li></ul></div> 
        </div>
        <div className="footer-bottom">
          <p>© 2025 Candle Atelier LLC. 1247 Pearl Street, Denver, CO 80203. All rights reserved.</p>
          <div className="payment-icons">
            {paymentIcons.map((Icon, i) => <Icon key={i} />)}
          </div>
        </div>
      </div>
    </footer>
  );
}
