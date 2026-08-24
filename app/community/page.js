'use client';
import FadeIn from '@/components/FadeIn';
import Newsletter from '@/components/Newsletter';

const gallery = [
  { img: '/products/molds/3d-peony-silicone-candle-mold-_2.jpg', user: '@maker_sarah' },
  { img: '/products/molds/3d-rotate-ball-silicone-candle_2.jpg', user: '@crafty_jen' },
  { img: '/products/molds/rachel-our-mother-hebrew-praye_2.jpg', user: '@handmade_emma' },
  { img: '/products/molds/3d-geometric-silicone-candle_2.jpg', user: '@diy_lisa' },
  { img: '/products/starter-kits/candle-making-pouring-pot-larg_2.jpg', user: '@wax_and_wick' },
  { img: '/products/workspace/15-7-x-11-7-large-silicone-she_2.jpg', user: '@studio_maria' },
  { img: '/products/business/12-pcs-7-oz-thick-glass-candle_2.jpg', user: '@candle_co' },
  { img: '/products/molds/3d-yak-shaped-candle-silicone_2.jpg', user: '@atelier_kate' },
  { img: '/products/starter-kits/candle-making-pouring-pot-32oz_2.jpg', user: '@pour_and_petal' },
  { img: '/products/workspace/silicone-painting-mat-kids-art_2.jpg', user: '@wicked_designs' },
  { img: '/products/business/200ml-empty-candle-jars-for-ma_2.jpg', user: '@honeycomb_candle' },
  { img: '/products/tools/teal-gold-aluminum-candle-cup-_2.jpg', user: '@the_wax_bar' },
];

export default function CommunityPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Maker Community</h1>
          <p>Share your candle creations and connect with fellow makers</p>
        </div>
      </section>
      <section className="container" style={{ paddingBottom: 40 }}>
        <div className="text-center" style={{ marginBottom: 32 }}>
          <FadeIn><span className="hero-tag">#CandleAtelier</span></FadeIn>
          <FadeIn delay={100}><h2>Share Your Creations</h2></FadeIn>
          <FadeIn delay={200}><p style={{ color: 'var(--deep-brown-light)' }}>Tag us on Instagram @candleatelier for a chance to be featured</p></FadeIn>
        </div>
        <div className="gallery-grid">
          {gallery.map((item, i) => (
            <FadeIn key={i} delay={(i % 4) * 50}>
              <div className="gallery-item">
                <img src={item.img} alt={item.user} loading="lazy" style={{ width: '100%', height: 'auto' }} />
                <div className="gallery-item-overlay"><span>{item.user}</span></div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
      <Newsletter />
    </>
  );
}
