import { notFound } from 'next/navigation';
import IllustrationBookPage from '@/components/illustration/IllustrationBookPage';
import LocalizedStructuredData from '@/components/LocalizedStructuredData';
import { illustrationProjects, EMPTY_ILLUSTRATION_SLUG } from '@/data/childrensIllustration';
import { illustrationMetadata, illustrationSchemas } from '@/lib/illustration';

interface Props { params: { book: string } }
export const dynamicParams = false;

export function generateStaticParams() {
  return illustrationProjects.length
    ? illustrationProjects.map(project => ({ book: project.id }))
    : [{ book: EMPTY_ILLUSTRATION_SLUG }];
}

export function generateMetadata({ params }: Props) {
  const project = illustrationProjects.find(item => item.id === params.book);
  if (!project && !(params.book === EMPTY_ILLUSTRATION_SLUG && !illustrationProjects.length)) notFound();
  return illustrationMetadata('en', project);
}

export default function Page({ params }: Props) {
  const project = illustrationProjects.find(item => item.id === params.book);
  if (!project) notFound();
  return <>
    <LocalizedStructuredData en={illustrationSchemas('en', project)} es={illustrationSchemas('es', project)} />
    <IllustrationBookPage key={project.id} project={project} />
  </>;
}
