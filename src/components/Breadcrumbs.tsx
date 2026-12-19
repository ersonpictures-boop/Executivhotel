import { ChevronRight } from 'lucide-react';
import { Link } from '../lib/router';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items, tone = 'light' }: { items: BreadcrumbItem[]; tone?: 'light' | 'dark' }) {
  const textBase = tone === 'dark' ? 'text-white/70' : 'text-slate-muted';
  const textCurrent = tone === 'dark' ? 'text-white' : 'text-navy';
  const hoverClass = tone === 'dark' ? 'hover:text-amber-gold-light' : 'hover:text-amber-gold-text';

  return (
    <nav aria-label="Breadcrumb" className={`text-xs ${textBase}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-50 shrink-0" aria-hidden="true" />}
              {isLast || !item.to ? (
                <span aria-current={isLast ? 'page' : undefined} className={`font-medium ${textCurrent}`}>
                  {item.label}
                </span>
              ) : (
                <Link to={item.to} className={`${hoverClass} transition-colors`}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
