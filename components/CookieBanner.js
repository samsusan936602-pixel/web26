'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('ca_cookie_ok')) {
      const t = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(t);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('ca_cookie_ok', 'all');
    setShow(false);
  };

  const reject = () => {
    localStorage.setItem('ca_cookie_ok', 'essential');
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="cookie-banner show">
      <p>We use cookies to enhance your experience. <Link href="/policies/cookies" style={{ color: 'var(--soft-pink)', textDecoration: 'underline' }}>Learn more</Link></p>
      <button className="btn btn-outline" onClick={reject} style={{ borderColor: 'rgba(255,255,255,.4)', color: '#fff' }}>Reject Non-Essential</button>
      <button className="btn btn-primary" onClick={accept}>Accept All</button>
    </div>
  );
}
