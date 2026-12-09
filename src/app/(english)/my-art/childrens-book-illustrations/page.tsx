import ChildrensIllustration from '@/components/illustration/ChildrensIllustration';
import LocalizedStructuredData from '@/components/LocalizedStructuredData';
import { illustrationSchemas } from '@/lib/illustration';

export default function Page() {
  return <><LocalizedStructuredData en={illustrationSchemas('en')} es={illustrationSchemas('es')} /><ChildrensIllustration /></>;
}
