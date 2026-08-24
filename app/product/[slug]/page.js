import { products, getProductBySlug, getRelatedProducts } from '@/lib/products';
import ProductDetailClient from './ProductDetailClient';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: 'Product Not Found — Candle Atelier' };
  return {
    title: `${product.name} — Candle Atelier`,
    description: product.description || `Buy ${product.name} at Candle Atelier. Premium candle making supplies.`,
    alternates: { canonical: `https://candleatelier.com/product/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.description || '',
      type: 'website',
      url: `https://candleatelier.com/product/${product.slug}`,
      images: product.images?.slice(0, 3).map((img) => ({ url: img, width: 1200, height: 630, alt: product.name })),
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description: product.description || '',
      images: product.images?.slice(0, 1) || [],
    },
  };
}

export default function ProductDetailPage({ params }) {
  const product = getProductBySlug(params.slug);
  const related = getRelatedProducts(product, 4);

  const jsonLd = product ? {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description || '',
    image: product.images || [],
    sku: product.id,
    category: product.category,
    brand: { '@type': 'Brand', name: 'Candle Atelier' },
    offers: {
      '@type': 'Offer',
      price: product.price.toFixed(2),
      priceCurrency: 'USD',
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: `https://candleatelier.com/product/${product.slug}`,
      seller: { '@type': 'Organization', name: 'Candle Atelier LLC' },
    },
    aggregateRating: product.rating ? {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviews || 1,
    } : undefined,
  } : null;

  return (
    <>
      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      )}
      <ProductDetailClient product={product} related={related} />
    </>
  );
}
