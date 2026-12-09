import { ShopIndex } from '@/components/shop/ShopPages';
import { shopCopy } from '@/data/shopCopy';
import { shopDestinations } from '@/data/shopDestinations';
import { generateMetadata } from '@/lib/seo';

export const metadata = generateMetadata({
  title: shopCopy.en.title,
  description: shopCopy.en.description,
  path: '/shop/',
  noIndex: !shopDestinations.some(country => country.provider),
});

export default function Page() {
  return <ShopIndex />;
}
