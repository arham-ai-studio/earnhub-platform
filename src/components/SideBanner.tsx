'use client';
import { useEffect, useRef } from 'react';
import { useApp } from '@/components/Providers';

/**
 * The ONE banner ad slot on a page: side column on desktop,
 * stacked below content on mobile. Never fixed/overlay/popup.
 * Set NEXT_PUBLIC_MONETAG_BANNER_CODE (full Monetag banner tag/code)
 * or NEXT_PUBLIC_MONETAG_BANNER_ZONE_ID in Vercel env, then redeploy.
 * Empty env = renders nothing visible (no fake ad).
 */
export default function SideBanner() {
  const { lang } = useApp();
  const code = process.env.NEXT_PUBLIC_MONETAG_BANNER_CODE || '';
  const zoneId = process.env.NEXT_PUBLIC_MONETAG_BANNER_ZONE_ID || '';
  const adsterraKey = '088bded937578c42e6eab17e60adf1b4'; // Adsterra unit 32855218, 160x300, adult OFF
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!code && !zoneId) {
      // Adsterra 160x300 iframe banner (the ONE side banner)
      (window as any).atOptions = { key: adsterraKey, format: 'iframe', height: 300, width: 160, params: {} };
      const s = document.createElement('script');
      s.src = 'https://bauval.org/22/' + adsterraKey;
      s.setAttribute('data-cfasync', 'false');
      el.appendChild(s);
      return () => { el.innerHTML = ''; };
    }
    if (!code) return;
    el.innerHTML = code;
    // Scripts inserted via innerHTML do not execute; re-create them.
    el.querySelectorAll('script').forEach((old) => {
      const s = document.createElement('script');
      Array.from(old.attributes).forEach((a) => s.setAttribute(a.name, a.value));
      s.text = old.text;
      old.replaceWith(s);
    });
  }, [code, zoneId]);

  return (
    <aside data-ad-slot="side-banner" aria-label="Advertisement"
      className="w-full max-w-[220px] mx-auto lg:mx-0 lg:sticky lg:top-24 self-start border border-neutral-200 rounded-2xl bg-neutral-50 p-3 text-center overflow-hidden">
      <p className="text-[11px] uppercase tracking-widest text-neutral-400 mb-2">
        {lang === 'ur' ? 'اشتہار' : 'Advertisement'}
      </p>
      <div ref={ref} data-adsterra-key={!code && !zoneId ? adsterraKey : undefined} data-monetag-zone={zoneId || undefined}
        className="min-h-[300px] w-[160px] max-w-full mx-auto grid place-items-center overflow-hidden [&_iframe]:max-w-full [&_img]:max-w-full" />
    </aside>
  );
}
