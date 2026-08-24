'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';
import { useToast } from '@/lib/ToastContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) { showToast('Please fill all fields'); return; }
    setLoading(true);
    try {
      const user = await login(email, password);
      showToast(`Welcome back, ${user.name || user.email}!`, 'success');
      setTimeout(() => router.push('/'), 1500);
    } catch {
      showToast('Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Welcome Back</h2>
        <p className="auth-sub">Sign in to your Candle Atelier account</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label>Email Address</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" required /></div>
          <div className="form-group"><label>Password</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" required /></div>
          <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
        </form>
        <div className="auth-divider"><span>or continue with</span></div>
        <div className="auth-social">
          <button onClick={() => showToast('Google login via API /api/auth/google', '')}>Google</button>
          <button onClick={() => showToast('Facebook login via API /api/auth/facebook', '')}>Facebook</button>
        </div>
        <div className="auth-link">Don&apos;t have an account? <Link href="/account/register">Create one</Link></div>
      </div>
    </div>
  );
}
