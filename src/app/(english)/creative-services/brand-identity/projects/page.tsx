import { DesignProjectGallery } from '@/components/design/DesignProjects';
import { designProjectMetadata } from '@/data/designProjectMetadata';

export const metadata = designProjectMetadata('en', 'branding');

export default function Page() {
  return <DesignProjectGallery category="branding" />;
}
