/**
 * Site-wide brand identity. Single source of truth — change values here to
 * re-brand without touching any component.
 */
export const SITE = {
  brand: 'Ritual & Linen',
  displayName: 'Ritual & Linen',
  /** Full legal entity. Used in the About section, footer, and schema.org metadata. */
  legalEntity: 'Ritual & Linen BV',
  domain: 'ritual-linnen.com',
  url: 'https://www.ritual-linnen.com',
  legal: {
    kvk: '42119524',
    vat: 'TODO', // VAT number to be added later — gated out of the UI until real.
  },
  contact: {
    email: 'info@ritual-linnen.com',
    phone: '', // empty string = hidden
    address: {
      line1: 'Zinkstraat 24',
      line2: '',
      postalCode: '4823 AD',
      city: 'Breda',
      country: 'Netherlands',
      countryCode: 'NL',
    },
  },
  // No public social profiles supplied yet — kept empty so nothing invented is rendered.
  social: [] as { label: string; href: string }[],
  // Must mirror astro.config.mjs i18n.locales
  locales: ['en', 'nl'] as const,
  defaultLocale: 'en' as const,
} as const;

export type Locale = (typeof SITE.locales)[number];

export const LOCALE_LABELS: Record<Locale, { label: string; native: string; htmlLang: string }> = {
  en: { label: 'English', native: 'English', htmlLang: 'en-US' },
  nl: { label: 'Dutch', native: 'Nederlands', htmlLang: 'nl-NL' },
};
