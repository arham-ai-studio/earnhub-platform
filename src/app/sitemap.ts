import type { MetadataRoute } from 'next';
const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://earnhub-platform-earnhub3.vercel.app';
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/dashboard/tasks', '/how-it-works', '/faq', '/about', '/contact', '/login', '/register', '/privacy', '/terms', '/refund'];
  return paths.map((p) => ({ url: SITE + p, changeFrequency: p === '' ? 'weekly' : 'monthly', priority: p === '' ? 1 : 0.7 }));
}
