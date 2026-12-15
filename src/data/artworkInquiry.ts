import { canonicalUrl, SITE_CONFIG } from '@/lib/seo';
import { localizedPath, type Locale } from '@/i18n/routing';

/**
 * Optional content on the original Painting record, not a second catalog.
 * Omit inquiry (or set enabled: false) to hide it. Only approved bilingual
 * availability text belongs here; enabling an inquiry implies no sale status.
 */
export interface ArtworkInquiryConfig {
  enabled: boolean;
  availability?: { en: string; es: string };
}

export const artworkInquiryLabels = {
  en: {
    heading: 'About this artwork',
    action: 'Ask about this artwork by email',
    hint: 'Opens your email app with the artwork title and link. Nothing is sent automatically.',
    subject: 'Artwork inquiry',
    body: 'I would like to ask about this artwork:',
  },
  es: {
    heading: 'Sobre esta obra',
    action: 'Consultar sobre esta obra por correo',
    hint: 'Abre tu aplicación de correo con el título y el enlace de la obra. No se envía nada automáticamente.',
    subject: 'Consulta sobre una obra',
    body: 'Me gustaría consultar sobre esta obra:',
  },
} satisfies Record<Locale, Record<'heading' | 'action' | 'hint' | 'subject' | 'body', string>>;

export function validateArtworkInquiry(value: unknown, context = 'Painting.inquiry'): asserts value is ArtworkInquiryConfig | undefined {
  if (value === undefined) return;
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`${context}: expected an object.`);
  }
  const config = value as Record<string, unknown>;
  for (const key of Object.keys(config)) {
    if (key !== 'enabled' && key !== 'availability') throw new Error(`${context}.${key}: unknown field.`);
  }
  if (typeof config.enabled !== 'boolean') throw new Error(`${context}.enabled: expected an explicit boolean.`);
  if (config.availability !== undefined) {
    const text = config.availability;
    if (!text || typeof text !== 'object' || Array.isArray(text)) {
      throw new Error(`${context}.availability: expected EN/ES text.`);
    }
    for (const key of Object.keys(text)) {
      if (key !== 'en' && key !== 'es') throw new Error(`${context}.availability.${key}: unknown locale.`);
    }
    for (const locale of ['en', 'es'] as const) {
      const localized = (text as Record<string, unknown>)[locale];
      if (typeof localized !== 'string' || !localized.trim()) {
        throw new Error(`${context}.availability.${locale}: expected nonempty text.`);
      }
    }
  }
}

export function artworkInquiryHref(
  painting: { id: string; title: string },
  collectionId: string,
  locale: Locale,
): string {
  const segment = (id: string) => {
    if (typeof id !== 'string' || !id.trim() || id === '.' || id === '..' || /[\u0000-\u001f\u007f]/.test(id)) {
      throw new Error('Artwork inquiry: invalid route ID.');
    }
    return encodeURIComponent(id);
  };
  if (typeof painting.title !== 'string' || !painting.title.trim()) throw new Error('Artwork inquiry: title is required.');
  const url = canonicalUrl(localizedPath(`/art/${segment(collectionId)}/${segment(painting.id)}/`, locale));
  const copy = artworkInquiryLabels[locale];
  // Keep the subject on one line; all query values are encoded independently.
  const subject = `${copy.subject}: ${painting.title.replace(/[\r\n]+/g, ' ')}`;
  const body = `${copy.body}\n\n${painting.title}\n${url}`;
  return `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
