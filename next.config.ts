import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The site is plain HTML, CSS and JS in `out/`, served by Firebase Hosting.
  // Cache Components and Partial Prefetching can't be used with a static export.
  output: 'export'
};

export default nextConfig;
