import { notFound } from 'next/navigation';
import { ShopCountry } from '@/components/shop/ShopPages';
import { shopCopy } from '@/data/shopCopy';
import { shopDestinations, shopCountryPath } from '@/data/shopDestinations';
import { generateMetadata as createMetadata } from '@/lib/seo';

interface Props { params: { country: string } }

export const dynamicParams = false;

export function generateStaticParams() {
  return shopDestinations.map(country => ({ country: country.slug }));
}

export function generateMetadata({ params }: Props) {
  const country = shopDestinations.find(item => item.slug === params.country);
  if (!country) notFound();
  return createMetadata({
    title: `${shopCopy.en.title} · ${country.name.en}`,
    description: `${country.name.en}. ${country.provider ? shopCopy.en.readyText : shopCopy.en.pendingText}`,
    path: shopCountryPath(country.slug),
    noIndex: !country.provider,
  });
}

export default function Page({ params }: Props) {
  const country = shopDestinations.find(item => item.slug === params.country);
  if (!country) notFound();
  return <ShopCountry country={country} />;
}
