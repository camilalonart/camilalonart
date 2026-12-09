'use client';

import { useState } from 'react';
import SecureImage from '@/components/SecureImage';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { GallerySortControl, useGallerySort } from '@/components/GallerySorting';
import { useDialog } from '@/hooks/useDialog';
import { useTranslation } from '@/i18n/TranslationContext';
import { illustrationSections, type IllustrationProject } from '@/data/illustrationCatalog';
import { illustrationBookCopy } from '@/data/illustrationBookCopy';
import { galleryFilename } from '@/utils/gallerySorting';
import styles from './ChildrensIllustration.module.css';

export default function IllustrationGallery({ project }: { project: IllustrationProject }) {
  const { locale } = useTranslation();
  const copy = illustrationBookCopy[locale];
  const [section, setSection] = useState('all');
  const [selected, setSelected] = useState<string | null>(null);
  const sorting = useGallerySort(project.images.filter(image => section === 'all' || image.section === section), image => ({
    filename: galleryFilename(image.src), caption: image.caption?.[locale], width: image.width, height: image.height,
  }));
  const index = sorting.items.findIndex(image => image.src === selected);
  const current = sorting.items[index];
  const close = () => setSelected(null);
  const dialogRef = useDialog(index >= 0, close);
  const move = (offset: number) => setSelected(src => {
    const position = sorting.items.findIndex(image => image.src === src);
    return position < 0 ? null : sorting.items[(position + offset + sorting.items.length) % sorting.items.length].src;
  });
  const sections = illustrationSections.filter(kind => project.images.some(image => image.section === kind));
  return <>
    <div className={styles.catalogToolbar}>
      {sections.length > 1 && <div className={styles.filters} role="group" aria-label={copy.illustrations}>
        {['all', ...sections].map(kind => <button key={kind} type="button" aria-pressed={section === kind}
          onClick={() => { setSection(kind); close(); }}>{kind === 'all' ? copy.allImages : copy[kind as typeof illustrationSections[number]]}</button>)}
      </div>}
      <GallerySortControl {...sorting} />
    </div>
    <div className={styles.gallery} data-illustration-gallery>
      {sorting.items.map(image => <figure key={image.src}>
        <button type="button" className={styles.imageFrame} style={{ aspectRatio: `${image.width} / ${image.height}` }}
          aria-haspopup="dialog" aria-label={`${copy.enlarge}: ${image.alt[locale]}`} onClick={() => setSelected(image.src)}>
          <SecureImage src={image.src} alt={image.alt[locale]} fill objectFit="contain"
            sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1200px) 45vw, 550px" />
        </button>
        {image.caption && <figcaption className={styles.caption}>{image.caption[locale]}</figcaption>}
      </figure>)}
    </div>
    {current && <div ref={dialogRef} className={styles.lightbox} role="dialog" aria-modal="true"
      aria-label={project.title[locale]} tabIndex={-1}
      onContextMenu={event => event.preventDefault()} onDragStart={event => event.preventDefault()}
      onKeyDown={event => {
        if (event.defaultPrevented || sorting.items.length < 2) return;
        if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
        if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
      }}>
      <div className={styles.readerToolbar}>
        <p>{project.title[locale]}</p>
        <div><LanguageSwitcher /><button type="button" onClick={close} aria-label={copy.close}>×</button></div>
      </div>
      <div className={styles.readerImage}><SecureImage key={current.src} src={current.src} alt={current.alt[locale]} fill objectFit="contain" sizes="95vw" /></div>
      <div className={styles.readerToolbar}>
        <div className={styles.readerCaption} aria-live="polite">
          <p>{index + 1} {copy.of} {sorting.items.length}</p>
          {current.caption && <p>{current.caption[locale]}</p>}
        </div>
        {sorting.items.length > 1 && <div>
          <button type="button" onClick={() => move(-1)} aria-label={copy.previous}>←</button>
          <button type="button" onClick={() => move(1)} aria-label={copy.next}>→</button>
        </div>}
      </div>
    </div>}
  </>;
}
