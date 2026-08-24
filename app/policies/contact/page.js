'use client';
import { useToast } from '@/lib/ToastContext';
import API from '@/lib/api';

export default function ContactPage() {
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    const res = await API.contact(data);
    if (res.success) {
      showToast('Message sent! We will get back to you soon.', 'success');
      e.target.reset();
    }
  };

  return (
    <section className="policy-page">
      <div className="container">
        <div className="policy-content">
          <h1>Contact Us</h1>
          <p className="last-updated">We are here to help! Reach out to us anytime.</p>
          <h2>Company Information</h2>
          <ul>
            <li><strong>Candle Atelier LLC</strong></li>
            <li>1247 Pearl Street, Denver, CO 80203</li>
            <li>Phone: (720) 555-0142</li>
            <li>Hours: Monday - Friday, 9:00 AM - 5:00 PM Mountain Time</li>
          </ul>
          <h2>Email Addresses</h2>
          <ul>
            <li><strong>General Inquiries:</strong> hello@candleatelier.com</li>
            <li><strong>Customer Support:</strong> support@candleatelier.com</li>
            <li><strong>Returns &amp; Exchanges:</strong> returns@candleatelier.com</li>
            <li><strong>Wholesale:</strong> wholesale@candleatelier.com</li>
            <li><strong>Privacy:</strong> privacy@candleatelier.com</li>
          </ul>
          <h2>Send Us a Message</h2>
          <form onSubmit={handleSubmit} style={{ marginTop: 16 }}>
            <div className="form-group"><label>Name</label><input type="text" name="name" placeholder="Your name" required /></div>
            <div className="form-group"><label>Email</label><input type="email" name="email" placeholder="your@email.com" required /></div>
            <div className="form-group"><label>Subject</label><input type="text" name="subject" placeholder="How can we help?" /></div>
            <div className="form-group"><label>Message</label><textarea name="message" rows="5" placeholder="Tell us more..." style={{ width: '100%', padding: '12px 16px', border: '1px solid var(--warm-beige)', borderRadius: 'var(--radius-sm)', background: 'var(--cream)', fontSize: '.9rem' }} /></div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
          <h2>FAQ</h2>
          <p><strong>Q: Do you ship internationally?</strong><br />A: Currently, we only ship within the United States.</p>
          <p><strong>Q: How long is your return window?</strong><br />A: We accept returns within 7 days of delivery.</p>
          <p><strong>Q: Do you offer wholesale pricing?</strong><br />A: Yes, contact us at wholesale@candleatelier.com for wholesale inquiries.</p>
        </div>
      </div>
    </section>
  );
}
