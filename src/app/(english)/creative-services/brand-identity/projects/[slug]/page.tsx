import { notFound } from 'next/navigation';
import { DesignProjectDetail } from '@/components/design/DesignProjects';
import { designStaticParams, findDesignProject, EMPTY_DESIGN_SLUG, projectsForCategory } from '@/data/designProjects';
import { designProjectMetadata } from '@/data/designProjectMetadata';

export const dynamicParams = false;
export function generateStaticParams() {
  // Next 14 static export requires one parameter even when every project is a draft.
  return designStaticParams('branding');
}
export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = findDesignProject('branding', params.slug);
  if (!project && !(params.slug === EMPTY_DESIGN_SLUG && !projectsForCategory('branding').length)) notFound();
  return designProjectMetadata('en', 'branding', project);
}
export default function Page({ params }: { params: { slug: string } }) {
  const project = findDesignProject('branding', params.slug);
  if (!project) notFound();
  return <DesignProjectDetail project={project} />;
}
