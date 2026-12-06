import '@/app/globals.css';
import { siteUrl } from '@/data/site';
import type { Metadata, Viewport } from 'next';

const title = 'Ravi Gaud | Full Stack Developer & Team Lead';
// Search results cut a description off at about 160 characters.
const description =
  'Ravi Gaud is a Full Stack Developer and Team Lead with 4+ years building web, mobile, and AI applications with Angular, React, Next.js, Node.js, and Claude.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: '/' },
  authors: [{ name: 'Ravi Gaud', url: 'https://github.com/gaudravi09' }],
  keywords: [
    'Ravi Gaud',
    'Full Stack Developer',
    'Team Lead',
    'Agentic AI',
    'Anthropic Claude',
    'Angular',
    'React',
    'Next.js',
    'Ionic',
    'Node.js',
    'Spring Boot'
  ],
  openGraph: { title, description, url: '/', siteName: 'Ravi Gaud', locale: 'en_IN', type: 'profile', firstName: 'Ravi', lastName: 'Gaud' },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 } }
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf6f0' },
    { media: '(prefers-color-scheme: dark)', color: '#15110e' }
  ]
};

// Runs while the HTML is parsed, so the saved theme (or else the system
// theme) is applied before the first paint and the page never flashes.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
