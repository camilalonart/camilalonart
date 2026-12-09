import { notFound } from 'next/navigation';
import EverydayCollectionPage from '@/components/everyday/EverydayCollectionPage';
import LocalizedStructuredData from '@/components/LocalizedStructuredData';
import { everydayCollections, EMPTY_EVERYDAY_SLUG } from '@/data/everydayPhotography';
import { everydayMetadata, everydaySchemas } from '@/lib/everydayPhotography';

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  // Next 14 needs one parameter for static export even when all collections are drafts.
  return everydayCollections.length
    ? everydayCollections.map(collection => ({ slug: collection.slug }))
    : [{ slug: EMPTY_EVERYDAY_SLUG }];
}

export function generateMetadata({ params }: Props) {
  const collection = everydayCollections.find(item => item.slug === params.slug);
  if (!collection && !(params.slug === EMPTY_EVERYDAY_SLUG && !everydayCollections.length)) notFound();
  return everydayMetadata('en', collection);
}

export default function Page({ params }: Props) {
  const collection = everydayCollections.find(item => item.slug === params.slug);
  if (!collection) notFound();
  return (
    <>
      <LocalizedStructuredData en={everydaySchemas('en', collection)} es={everydaySchemas('es', collection)} />
      <EverydayCollectionPage key={collection.slug} collection={collection} />
    </>
  );
}
