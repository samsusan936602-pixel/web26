'use client';
import Link from 'next/link';
import FadeIn from '@/components/FadeIn';
import Newsletter from '@/components/Newsletter';

const guides = [
  { tag: 'Beginner Guide', title: 'How to Make Your First Candle', desc: 'A complete step-by-step guide for absolute beginners. Learn wax types, wick selection, and pouring techniques.', img: '/products/starter-kits/candle-making-pouring-pot-larg_3.jpg' },
  { tag: 'Tutorial', title: 'Choosing the Right Mold', desc: 'Silicone vs. metal vs. container molds. Which mold is best for your candle design and skill level.', img: '/products/molds/3d-peony-silicone-candle-mold-_3.jpg' },
  { tag: 'Tutorial', title: 'Wick Selection Guide', desc: 'Understanding wick sizes, materials, and how to center them perfectly for an even burn.', img: '/products/tools/teal-gold-aluminum-candle-cup-_3.jpg' },
  { tag: 'Business Tips', title: 'Starting Your Candle Business on Etsy', desc: 'From hobby to handmade business. Pricing, packaging, and marketing tips for Etsy sellers.', img: '/products/business/12-pcs-7-oz-thick-glass-candle_3.jpg' },
  { tag: 'Advanced', title: 'Creating Sculptural Candles', desc: 'Take your candle making to the next level with 3D silicone molds and sculptural designs.', img: '/products/molds/3d-rotate-ball-silicone-candle_3.jpg' },
  { tag: 'Business Tips', title: 'Wholesale & Batch Production', desc: 'Scale your candle production with batch-making tools and efficient workflows.', img: '/products/workspace/15-7-x-11-7-large-silicone-she_3.jpg' },
];

export default function LearnPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Learn Candle Making</h1>
          <p>Tutorials, guides, and business tips for every candle maker</p>
          <div className="breadcrumb"><Link href="/">Home</Link> <span>/</span> <span>Learn</span></div>
        </div>
      </section>
      <section className="container">
        <div className="learn-grid">
          {guides.map((g, i) => (
            <FadeIn key={i} delay={(i % 3) * 100}>
              <div className="learn-card">
                <div className="learn-card-img">
                  <img src={g.img} alt={g.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="learn-card-body">
                  <div className="tag">{g.tag}</div>
                  <h3>{g.title}</h3>
                  <p>{g.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
      <Newsletter />
    </>
  );
}
