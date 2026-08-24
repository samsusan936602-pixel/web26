import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="not-found-page">
      <div>
        <h1>404</h1>
        <p>This page melted away. Let&apos;s get you back on track.</p>
        <Link href="/" className="btn btn-primary">Back to Home</Link>
      </div>
    </div>
  );
}
