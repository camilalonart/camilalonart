import { DesignProjectGallery } from '@/components/design/DesignProjects';
import { designProjectMetadata } from '@/data/designProjectMetadata';

export const metadata = designProjectMetadata('en', 'ux');

export default function Page() {
  return <DesignProjectGallery category="ux" />;
}
