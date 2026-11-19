import type { NextConfig } from 'next';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// The Express API (backend) answers /api/*; the browser sees one origin, so the refresh cookie just works.
const backend = process.env.BACKEND_URL ?? 'http://localhost:4000';
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const config: NextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  // The dev-only "N" badge sat on top of the sidebar's last menu items.
  devIndicators: { position: 'bottom-right' },
  turbopack: {
    root: path.resolve(projectRoot, '..'),
  },
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${backend}/api/:path*` }];
  },
};

export default config;
