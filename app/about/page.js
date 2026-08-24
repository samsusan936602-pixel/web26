'use client';
import Link from 'next/link';
import Image from 'next/image';
import FadeIn from '@/components/FadeIn';
import Newsletter from '@/components/Newsletter';

const values = [
  { icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5', title: 'Quality First', desc: 'Every tool and material is tested by real makers before it reaches our shop.' },
  { icon: 'M12 21l-9-9 9-9 9 9-9 9zM12 7v10M7 12h10', title: 'Maker Community', desc: 'We are building a community of creative makers who inspire and support each other.' },
  { icon: 'M5 3l2 18h10l2-18M5 3h14M9 3v4a3 3 0 006 0V3M12 11v6', title: 'Handmade with Love', desc: 'We celebrate the art of handmade. Every candle tells a story of its maker.' },
];

export default function AboutPage() {
  return (
    <>
      <section className="about-section">
        <div className="container">
          <div className="about-grid">
            <FadeIn className="about-img slide-left">
              <Image src="/products/starter-kits/candle-making-pouring-pot-larg_4.jpg" alt="Candle Atelier Studio" fill sizes="(max-width: 1024px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
            </FadeIn>
            <FadeIn className="about-content slide-right">
              <span className="hero-tag">Our Story</span>
              <h2>Create Candles. Create Moments.</h2>
              <p>Candle Atelier was born from a simple belief: that making candles by hand is more than a hobby — it is a form of self-expression, a moment of mindfulness, and a way to create something beautiful from scratch.</p>
              <p>Founded in Denver, Colorado, we provide premium candle making supplies, tools, and kits designed for creative makers, DIY enthusiasts, and handmade entrepreneurs. From your first beginner kit to professional batch production tools, we are here to support your candle making journey.</p>
              <p>We believe in quality tools, beautiful design, and the joy of creating with your hands. Every product we curate is tested by real makers to ensure it meets our standards of craftsmanship and reliability.</p>
            </FadeIn>
          </div>
          <div className="value-grid">
            {values.map((v, i) => (
              <FadeIn key={i} className="value-card scale-in" delay={i * 100}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={v.icon} /></svg>
                <h4>{v.title}</h4>
                <p>{v.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      <section className="newsletter">
        <div className="container">
          <h2>Start Your Candle Journey</h2>
          <p>Join thousands of makers who create with Candle Atelier tools</p>
          <Link href="/shop/starter-kits" className="btn btn-primary" style={{ background: 'var(--white)', color: 'var(--soft-pink-dark)' }}>Shop Starter Kits</Link>
        </div>
      </section>
    </>
  );
}
