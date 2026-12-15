import type { Locale } from '@/i18n/routing';

export const photographyServices = ['pets', 'family', 'headshots', 'wedding', 'events'] as const;
export type PhotographyService = typeof photographyServices[number];
export const photographyTermFields = ['taxes', 'booking', 'delivery', 'cancellation'] as const;
export type PhotographyTermField = typeof photographyTermFields[number];

/**
 * Add only owner-approved facts, separately for each service. Currency is an
 * uppercase ISO 4217 code supported by Intl; it clarifies, never converts prices.
 * Omit unknown fields. Null or {} renders nothing; supplied text needs EN and ES.
 */
export type PhotographyTermsContent = {
  currency?: string;
} & Partial<Record<PhotographyTermField, Record<Locale, string>>>;

export const photographyTerms: Record<PhotographyService, PhotographyTermsContent | null> = {
  pets: null,
  family: null,
  headshots: null,
  wedding: null,
  events: null,
};

export const photographyTermsLabels = {
  en: { heading: 'Pricing & booking details', currency: 'Currency', taxes: 'Taxes', booking: 'Booking', delivery: 'Delivery', cancellation: 'Cancellation' },
  es: { heading: 'Detalles de precios y reservas', currency: 'Moneda', taxes: 'Impuestos', booking: 'Reserva', delivery: 'Entrega', cancellation: 'Cancelación' },
} satisfies Record<Locale, Record<PhotographyTermField | 'heading' | 'currency', string>>;

export function validatePhotographyTerms(value: unknown, context = 'photographyTerms'): asserts value is PhotographyTermsContent | null | undefined {
  if (value === null || value === undefined) return;
  if (typeof value !== 'object' || Array.isArray(value)) throw new Error(`${context}: expected an object or null.`);
  const terms = value as Record<string, unknown>;
  for (const key of Object.keys(terms)) {
    if (key !== 'currency' && !photographyTermFields.includes(key as PhotographyTermField)) {
      throw new Error(`${context}.${key}: unknown field.`);
    }
  }
  if (terms.currency !== undefined) {
    let supported: string[];
    try {
      supported = Intl.supportedValuesOf('currency');
    } catch {
      throw new Error(`${context}.currency: this environment cannot validate supported ISO currency codes.`);
    }
    if (typeof terms.currency !== 'string' || !/^[A-Z]{3}$/.test(terms.currency) || !supported.includes(terms.currency)) {
      throw new Error(`${context}.currency: expected a supported uppercase ISO 4217 currency code.`);
    }
  }
  for (const field of photographyTermFields) {
    const text = terms[field];
    if (text === undefined) continue;
    if (!text || typeof text !== 'object' || Array.isArray(text)) throw new Error(`${context}.${field}: expected EN/ES text.`);
    for (const key of Object.keys(text)) {
      if (key !== 'en' && key !== 'es') throw new Error(`${context}.${field}.${key}: unknown locale.`);
    }
    for (const locale of ['en', 'es'] as const) {
      const localized = (text as Record<string, unknown>)[locale];
      if (typeof localized !== 'string' || !localized.trim()) throw new Error(`${context}.${field}.${locale}: expected nonempty text.`);
    }
  }
}
