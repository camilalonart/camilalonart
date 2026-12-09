import EverydayPhotographyPage from '@/components/everyday/EverydayPhotographyPage';
import LocalizedStructuredData from '@/components/LocalizedStructuredData';
import { everydaySchemas } from '@/lib/everydayPhotography';

export default function Page() {
  return (
    <>
      <LocalizedStructuredData en={everydaySchemas('en')} es={everydaySchemas('es')} />
      <EverydayPhotographyPage />
    </>
  );
}
