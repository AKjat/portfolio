import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container" style={{ padding: '5rem 1.25rem', textAlign: 'center' }}>
      <h1>Page not found</h1>
      <p style={{ margin: '1rem 0 1.5rem' }}>That page doesn&apos;t exist.</p>
      <Link href="/">Go to the home page</Link>
    </div>
  );
}
