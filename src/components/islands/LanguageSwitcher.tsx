import { useEffect, useRef, useState } from 'react';
import { SITE, LOCALE_LABELS, type Locale } from '@config/site';
import { stripLocale, localizeUrl } from '@i18n/ui';

interface Props {
  currentLocale: Locale;
  currentPath: string;
}

export default function LanguageSwitcher({ currentLocale, currentPath }: Props) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const basePath = stripLocale(currentPath);

  return (
    <div ref={wrap} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="font-body text-sm uppercase tracking-[0.18em] text-ink-soft hover:text-gold-deep transition-colors px-2 py-1 cursor-pointer"
      >
        {currentLocale}
        <span aria-hidden="true" className="ml-1">▾</span>
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 mt-2 min-w-[10rem] bg-cream border border-line shadow-lg py-2"
        >
          {SITE.locales.map((loc) => {
            const active = loc === currentLocale;
            return (
              <li key={loc}>
                <a
                  href={localizeUrl(loc, basePath)}
                  className={`block px-4 py-2 text-sm font-body transition-colors ${
                    active
                      ? 'text-gold-deep bg-cream-deep'
                      : 'text-ink hover:bg-cream-deep hover:text-gold-deep'
                  }`}
                  aria-current={active ? 'true' : undefined}
                >
                  {LOCALE_LABELS[loc].native}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
