import { useEffect, useState } from 'react';
import type { Locale } from '@config/site';
import { useTranslations } from '@i18n/ui';

interface NavItem {
  href: string;
  label: string;
}

interface Props {
  locale: Locale;
  navItems: NavItem[];
}

export default function MobileMenu({ locale, navItems }: Props) {
  const [open, setOpen] = useState(false);
  const t = useTranslations(locale);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label={open ? t('common.closeMenu') : t('common.openMenu')}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-ink hover:text-gold-deep transition-colors"
      >
        <svg width="22" height="14" viewBox="0 0 22 14" fill="none" aria-hidden="true">
          {open ? (
            <>
              <line x1="2" y1="2" x2="20" y2="12" stroke="currentColor" strokeWidth="1.5" />
              <line x1="20" y1="2" x2="2" y2="12" stroke="currentColor" strokeWidth="1.5" />
            </>
          ) : (
            <>
              <line x1="0" y1="1" x2="22" y2="1" stroke="currentColor" strokeWidth="1.5" />
              <line x1="0" y1="7" x2="22" y2="7" stroke="currentColor" strokeWidth="1.5" />
              <line x1="0" y1="13" x2="22" y2="13" stroke="currentColor" strokeWidth="1.5" />
            </>
          )}
        </svg>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-30 bg-cream lg:hidden flex flex-col"
          onClick={(e) => {
            if (e.target instanceof HTMLAnchorElement) setOpen(false);
          }}
        >
          <div className="h-20 flex-shrink-0" aria-hidden="true" />
          <nav className="flex-1 flex flex-col items-center justify-center gap-8 px-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-display text-4xl text-ink hover:text-gold-deep transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
