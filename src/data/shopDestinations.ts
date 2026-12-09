import type { Locale } from '@/i18n/routing';

export interface ShopDestination {
  slug: string;
  code: string;
  name: Record<Locale, string>;
  provider: { name: string; url: string } | null;
}

// Edit providers here. null keeps a country visible as coming soon, without an outbound link.
// Add a country to this array to generate its EN/ES pages on the next build.
export const shopDestinations: ShopDestination[] = [
  { slug: 'colombia', code: 'CO', name: { en: 'Colombia', es: 'Colombia' }, provider: null },
  { slug: 'united-states', code: 'US', name: { en: 'United States', es: 'Estados Unidos' }, provider: null },
  { slug: 'canada', code: 'CA', name: { en: 'Canada', es: 'Canadá' }, provider: null },
];

export const shopPath = '/shop';
export const shopCountryPath = (slug: string) => `${shopPath}/${slug}/`;

export function validateShopDestinations(destinations: ShopDestination[]) {
  if (!destinations.length) throw new Error('Shop: configure at least one destination.');
  const slugs = new Set<string>();
  const codes = new Set<string>();
  for (const country of destinations) {
    if (!/^[a-z]+(?:-[a-z]+)*$/.test(country.slug) || ['index', 'gallery'].includes(country.slug) || slugs.has(country.slug)) {
      throw new Error(`Shop: invalid or duplicate country slug "${country.slug}".`);
    }
    if (!/^[A-Z]{2}$/.test(country.code) || codes.has(country.code) || !country.name.en.trim() || !country.name.es.trim()) {
      throw new Error(`Shop: ${country.slug} needs a unique country code and EN/ES names.`);
    }
    slugs.add(country.slug);
    codes.add(country.code);
    if (country.provider !== null) {
      if (!country.provider.name.trim()) throw new Error(`Shop: ${country.slug} needs a provider name.`);
      const url = new URL(country.provider.url);
      if (url.protocol !== 'https:' || url.username || url.password
        || ['localhost', '127.0.0.1', '[::1]', 'camilalonart.com'].includes(url.hostname)
        || url.hostname.endsWith('.camilalonart.com')
        || country.provider.url !== country.provider.url.trim()) {
        throw new Error(`Shop: ${country.slug} needs an external HTTPS storefront URL without credentials.`);
      }
    }
  }
}

validateShopDestinations(shopDestinations);
