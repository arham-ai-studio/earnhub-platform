'use client';
import { submitCriteria } from '@/lib/criteria';
import { useApp } from '@/components/Providers';

export default function CriteriaList({ compact = false }: { compact?: boolean }) {
  const { lang } = useApp();
  return (
    <div>
      <p className="font-bold">{lang === 'ur'
        ? 'کمائی صرف تب جب شرائط 100% پوری ہوں اور خریدار منظور کرے:'
        : 'Earning only if criteria are 100% met AND a buyer approves:'}</p>
      <ul className={`mt-3 grid gap-2 text-neutral-700 ${compact ? 'text-sm' : ''}`}>
        {submitCriteria.map((c) => (
          <li key={c.id} className="flex gap-2 items-start">
            <span className="shrink-0 inline-grid place-items-center w-5 h-5 mt-0.5 rounded-full bg-green-600 text-white text-xs font-bold">✓</span>
            <span>{lang === 'ur' ? c.ur : c.en}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
