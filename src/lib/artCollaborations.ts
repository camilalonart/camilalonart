import { COLLABORATION_TYPES, type Collaboration, type CollaborationText, type Collection } from '@/data/artPortfolio';

function requireText(value: string, field: string) {
  if (typeof value !== 'string' || !value.trim()) throw new Error(`Art collaborations: ${field} needs text.`);
}

function requireBilingual(value: CollaborationText, field: string) {
  for (const locale of ['en', 'es'] as const) requireText(value?.[locale], `${field}.${locale}`);
}

export function collaborationPainting(project: Collaboration, collections: readonly Collection[]) {
  if (!project.painting) return undefined;
  const { collectionId, paintingId } = project.painting;
  const painting = collections.find(collection => collection.id === collectionId)?.paintings.find(item => item.id === paintingId);
  if (!painting) throw new Error(`Art collaborations: "${project.id}" references an unknown painting: ${collectionId}/${paintingId}.`);
  return { painting, href: `/art/${collectionId}/${paintingId}/` };
}

export function validateArtCollaborations(projects: readonly Collaboration[], collections: readonly Collection[]) {
  const ids = new Set<string>();
  for (const project of projects) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.id) || ids.has(project.id)) {
      throw new Error(`Art collaborations: invalid or duplicate ID "${project.id}".`);
    }
    ids.add(project.id);
    if (!COLLABORATION_TYPES.includes(project.type)) throw new Error(`Art collaborations: unknown type for "${project.id}".`);
    requireBilingual(project.title, `${project.id}.title`);
    requireBilingual(project.description, `${project.id}.description`);
    if (project.excerpt !== undefined) requireBilingual(project.excerpt, `${project.id}.excerpt`);
    if (project.publication !== undefined) requireText(project.publication, `${project.id}.publication`);
    if (project.year !== undefined && (!Number.isSafeInteger(project.year) || project.year < 1)) {
      throw new Error(`Art collaborations: invalid year for "${project.id}".`);
    }
    if (project.externalUrl !== undefined) {
      const url = new URL(project.externalUrl);
      if (url.protocol !== 'https:' || url.username || url.password) {
        throw new Error(`Art collaborations: "${project.id}" needs a public HTTPS link.`);
      }
    }
    if (!Array.isArray(project.images)) throw new Error(`Art collaborations: "${project.id}" needs an images array.`);
    const sources = new Set<string>();
    for (const image of project.images) {
      if (!/^\/images\/[^?#\\]+\.webp$/i.test(image.src) ||
          image.src.split('/').some(part => part === '..' || part === '.') || sources.has(image.src)) {
        throw new Error(`Art collaborations: invalid or duplicate image for "${project.id}".`);
      }
      sources.add(image.src);
      if (![image.width, image.height].every(size => Number.isSafeInteger(size) && size > 0)) {
        throw new Error(`Art collaborations: "${project.id}" needs the original image dimensions.`);
      }
      requireBilingual(image.alt, `${project.id}.image.alt`);
    }
    for (const credit of project.credits ?? []) {
      requireText(credit.name, `${project.id}.credit.name`);
      requireBilingual(credit.role, `${project.id}.credit.role`);
    }
    collaborationPainting(project, collections);
  }
}
