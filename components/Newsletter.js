'use client';
import { useToast } from '@/lib/ToastContext';
import API from '@/lib/api';

export default function Newsletter() {
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const res = await API.subscribe(email);
    if (res.success) {
      showToast('Subscribed! Check your inbox for 10% off.', 'success');
      e.target.reset();
    }
  };

  return (
    <section className="newsletter">
      <div className="container">
        <h2>Join Our Maker Community</h2>
        <p>Get 10% off your first kit plus weekly candle making tips &amp; tutorials</p>
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <input type="email" name="email" placeholder="Enter your email" required />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </section>
  );
}
