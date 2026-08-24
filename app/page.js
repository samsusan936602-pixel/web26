'use client';
import Link from 'next/link';
import Image from 'next/image';
import FadeIn from '@/components/FadeIn';
import Newsletter from '@/components/Newsletter';
import ProductCard from '@/components/ProductCard';
import { getBestsellers } from '@/lib/products';

const categories = [
  { href: '/shop/starter-kits', name: 'Starter Kits', desc: 'Everything beginners need to start making candles', img: '/products/starter-kits/candle-making-pouring-pot-larg_1.jpg' },
  { href: '/shop/molds', name: 'Candle Molds', desc: 'Silicone, geometric & sculptural molds for unique shapes', img: '/products/molds/3d-peony-silicone-candle-mold-_1.jpg' },
  { href: '/shop/tools', name: 'Tools', desc: 'Pouring, mixing, wick tools for professional results', img: '/products/tools/teal-gold-aluminum-candle-cup-_1.jpg' },
  { href: '/shop/business', name: 'Business Supplies', desc: 'Packaging, labels & tools for Etsy sellers', img: '/products/business/12-pcs-7-oz-thick-glass-candle_1.jpg' },
];

const processSteps = [
  { icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5', title: 'Choose Mold', desc: 'Select your shape' },
  { icon: 'M12 2a4 4 0 014 4c0 2-4 8-4 8s-4-6-4-8a4 4 0 014-4zM12 18v4M8 22h8', title: 'Melt Wax', desc: 'Heat to right temp' },
  { icon: 'M12 3c-3 0-5 2-5 5 0 4 5 13 5 13s5-9 5-13c0-3-2-5-5-5zM12 8a2 2 0 100 4 2 2 0 000-4z', title: 'Add Fragrance', desc: 'Scent your candle' },
  { icon: 'M5 3v6a7 7 0 0014 0V3M5 3h14M9 3v6a3 3 0 006 0V3M12 16v5M8 21h8', title: 'Pour', desc: 'Fill your mold' },
  { icon: 'M5 3l2 18h10l2-18M5 3h14M9 3v4a3 3 0 006 0V3M12 11v6', title: 'Create', desc: 'Enjoy your candle' },
];

const galleryItems = [
  { img: '/products/molds/3d-peony-silicone-candle-mold-_1.jpg', user: '@maker_sarah' },
  { img: '/products/molds/3d-rotate-ball-silicone-candle_1.jpg', user: '@crafty_jen' },
  { img: '/products/molds/rachel-our-mother-hebrew-praye_1.jpg', user: '@handmade_emma' },
  { img: '/products/molds/3d-geometric-silicone-candle_1.jpg', user: '@diy_lisa' },
  { img: '/products/starter-kits/candle-making-pouring-pot-larg_1.jpg', user: '@wax_and_wick' },
  { img: '/products/workspace/15-7-x-11-7-large-silicone-she_1.jpg', user: '@studio_maria' },
  { img: '/products/business/12-pcs-7-oz-thick-glass-candle_1.jpg', user: '@candle_co' },
  { img: '/products/molds/3d-yak-shaped-candle-silicone_1.jpg', user: '@atelier_kate' },
];

export default function HomePage() {
  const bestsellers = getBestsellers(8);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: 'url(/products/starter-kits/candle-making-pouring-pot-larg_4.jpg)' }} />
        <div className="hero-content">
          <span className="hero-tag">Candle Making Supplies &amp; Tools</span>
          <h1>Create Your Own<br />Beautiful Candles</h1>
          <p className="hero-sub">Premium tools &amp; kits for candle making beginners and creative makers. Everything you need to craft handmade candles at home.</p>
          <Link href="/shop/starter-kits" className="btn btn-primary">Start Crafting</Link>
        </div>
        <div className="scroll-indicator">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 5v14M19 12l-7 7-7-7" /></svg>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <FadeIn><span className="hero-tag">Explore Our Collections</span></FadeIn>
            <FadeIn delay={100}><h2>Shop by Category</h2></FadeIn>
          </div>
          <div className="category-grid">
            {categories.map((cat, i) => (
              <FadeIn key={cat.href} delay={i * 100}>
                <Link href={cat.href} className="category-card">
                  <div className="category-card-img" style={{ position: 'relative' }}>
                    <Image src={cat.img} alt={cat.name} fill sizes="(max-width: 768px) 100vw, 25vw" style={{ objectFit: 'cover' }} />
                  </div>
                  <div className="category-card-body">
                    <h3>{cat.name}</h3>
                    <p>{cat.desc}</p>
                    <span className="category-card-link">Shop {cat.name} →</span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="section" style={{ background: 'var(--warm-beige)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <FadeIn><span className="hero-tag">Most Loved by Makers</span></FadeIn>
            <FadeIn delay={100}><h2>Best Sellers</h2></FadeIn>
          </div>
          <div className="product-grid">
            {bestsellers.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="section process-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 64 }}>
            <FadeIn><span className="hero-tag">Simple &amp; Joyful</span></FadeIn>
            <FadeIn delay={100}><h2>The Candle Making Process</h2></FadeIn>
          </div>
          <div className="process-grid">
            {processSteps.map((step, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="process-step">
                  <div className="process-step-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={step.icon} /></svg>
                  </div>
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Maker Gallery */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <FadeIn><span className="hero-tag">Community Creations</span></FadeIn>
            <FadeIn delay={100}><h2>Maker Gallery</h2></FadeIn>
            <FadeIn delay={200}><p style={{ color: 'var(--deep-brown-light)' }}>Share your candle creations with #CandleAtelier</p></FadeIn>
          </div>
          <div className="gallery-grid">
            {galleryItems.map((item, i) => (
              <FadeIn key={i} delay={(i % 4) * 50}>
                <div className="gallery-item">
                  <Image src={item.img} alt={item.user} fill sizes="(max-width: 768px) 50vw, 25vw" style={{ objectFit: 'cover' }} />
                  <div className="gallery-item-overlay"><span>{item.user}</span></div>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: 40 }}>
            <Link href="/community" className="btn btn-outline">View All Creations</Link>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
