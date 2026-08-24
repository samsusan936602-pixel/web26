'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';
import { useToast } from '@/lib/ToastContext';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) { showToast('Please fill all fields'); return; }
    if (password !== confirm) { showToast('Passwords do not match'); return; }
    if (password.length < 6) { showToast('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const user = await register(name, email, password);
      showToast(`Account created! Welcome, ${name}!`, 'success');
      setTimeout(() => router.push('/'), 1500);
    } catch {
      showToast('Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Join Candle Atelier</h2>
        <p className="auth-sub">Create your account and start crafting</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label>Full Name</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" required /></div>
          <div className="form-group"><label>Email Address</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" required /></div>
          <div className="form-group"><label>Password</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" required /></div>
          <div className="form-group"><label>Confirm Password</label><input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Re-enter password" required /></div>
          <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Creating account...' : 'Create Account'}</button>
        </form>
        <div className="auth-divider"><span>or sign up with</span></div>
        <div className="auth-social">
          <button onClick={() => showToast('Google signup via API /api/auth/google', '')}>Google</button>
          <button onClick={() => showToast('Facebook signup via API /api/auth/facebook', '')}>Facebook</button>
        </div>
        <div className="auth-link">Already have an account? <Link href="/account/login">Sign in</Link></div>
      </div>
    </div>
  );
}
