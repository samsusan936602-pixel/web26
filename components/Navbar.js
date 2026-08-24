'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCart } from '@/lib/CartContext';
import { useToast } from '@/lib/ToastContext';

const navLinks = [
  { href: '/shop', label: 'Shop' },
  { href: '/shop/starter-kits', label: 'Kits' },
  { href: '/shop/molds', label: 'Molds' },
  { href: '/shop/tools', label: 'Tools' },
  { href: '/shop/workspace', label: 'Workspace' },
  { href: '/shop/business', label: 'Business' },
  { href: '/learn', label: 'Learn' },
  { href: '/community', label: 'Community' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, setCartOpen } = useCart();
  const [cartBounce, setCartBounce] = useState(false);

  useEffect(() => {
    if (cartCount > 0) {
      setCartBounce(true);
      const t = setTimeout(() => setCartBounce(false), 400);
      return () => clearTimeout(t);
    }
  }, [cartCount]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?q=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <Link href="/" className="nav-logo">Candle<span>Atelier</span></Link>
          <div className={`nav-links ${mobileOpen ? 'open' : ''}`}>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={pathname === link.href ? 'active' : ''}>
                {link.label}
              </Link>
            ))}
          </div>
          <div className="nav-icons">
            <button className="nav-icon-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
            <Link href="/account/dashboard" className="nav-icon-btn" aria-label="Account">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </Link>
            <button className="nav-icon-btn" onClick={() => setCartOpen(true)} aria-label="Cart">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              {cartCount > 0 && <span className={`cart-count ${cartBounce ? 'bounce' : ''}`}>{cartCount}</span>}
            </button>
            <button className="nav-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
        {searchOpen && (
          <div className="container" style={{ paddingTop: 12, paddingBottom: 12 }}>
            <form onSubmit={handleSearch} style={{ display: 'flex', gap: 0, maxWidth: 600, margin: '0 auto' }}>
              <input
                type="text"
                placeholder="Search candle making supplies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ flex: 1, padding: '12px 20px', border: '1px solid #E8DDD0', borderRadius: '8px 0 0 8px', fontSize: '0.9rem', background: '#fff' }}
                autoFocus
              />
              <button type="submit" className="btn btn-primary" style={{ borderRadius: '0 8px 8px 0' }}>Search</button>
            </form>
          </div>
        )}
      </nav>
    </>
  );
}
