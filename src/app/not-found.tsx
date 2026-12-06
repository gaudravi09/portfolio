import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page not found | Ravi Gaud'
};

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>Page not found</h1>
      <p>This site has a single page, and this address is not it.</p>
      <Link href="/">Back to the portfolio</Link>
    </main>
  );
}
