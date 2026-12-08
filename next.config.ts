import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import { brochuresPublic } from './content/media';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600, 2048],
  },
  // www ↔ apex is handled by the Vercel domain settings (Project → Settings → Domains), not here:
  // a redirect in code plus an opposite redirect in Vercel loops forever.
  async redirects() {
    // While brochures are hidden (content/media.ts), old PDF links go to the Dealers page (temporary).
    return brochuresPublic ? [] : [{ source: '/downloads/:file*', destination: '/en/dealers', permanent: false }];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
