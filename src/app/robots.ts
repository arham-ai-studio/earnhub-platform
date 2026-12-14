import type { MetadataRoute } from 'next';
const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://earnhub-platform-earnhub3.vercel.app';
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/dashboard/submit', '/dashboard/submissions', '/dashboard/wallet', '/dashboard/withdraw', '/dashboard/transactions', '/dashboard/profile', '/dashboard/support', '/api/'] },
    sitemap: SITE + '/sitemap.xml',
  };
}
