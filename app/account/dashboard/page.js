'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';
import { useToast } from '@/lib/ToastContext';

export default function DashboardPage() {
  const { user, loading, logout } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.push('/account/login');
  }, [user, loading, router]);

  if (!user) return null;

  return (
    <section className="cart-page">
      <div className="container" style={{ maxWidth: 600 }}>
        <h1 style={{ marginBottom: 24 }}>My Account</h1>
        <div className="cart-items" style={{ padding: 32 }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--soft-pink)', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', color: '#fff', fontWeight: 700 }}>
              {user.name?.[0]?.toUpperCase() || user.email[0]?.toUpperCase()}
            </div>
            <h3>{user.name || user.email}</h3>
            <p style={{ color: 'var(--deep-brown-light)', fontSize: '.9rem' }}>{user.email}</p>
          </div>
          <Link href="/shop" className="btn btn-outline" style={{ width: '100%', marginBottom: 12 }}>Continue Shopping</Link>
          <Link href="/cart" className="btn btn-outline" style={{ width: '100%', marginBottom: 12 }}>View Cart</Link>
          <button className="btn btn-ghost" style={{ width: '100%', color: 'var(--soft-pink-dark)' }} onClick={() => { logout(); showToast('Logged out successfully'); router.push('/'); }}>
            Sign Out
          </button>
        </div>
      </div>
    </section>
  );
}
