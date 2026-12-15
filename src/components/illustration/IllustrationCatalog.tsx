'use client';

import { useState } from 'react';
import SecureImage from '@/components/SecureImage';
import { GallerySortControl, useGallerySort } from '@/components/GallerySorting';
import Link from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';
import { illustrationCopy, illustrationProjects, illustrationProjectPath } from '@/data/childrensIllustration';
import { illustrationCategories } from '@/data/illustrationCatalog';
import { illustrationBookCopy } from '@/data/illustrationBookCopy';
import styles from './ChildrensIllustration.module.css';

export default function IllustrationCatalog() {
  const { locale } = useTranslation();
  const copy = illustrationCopy[locale];
  const labels = illustrationBookCopy[locale];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const search = query.trim().toLocaleLowerCase(locale);
  const filtered = illustrationProjects.filter(book => (category === 'all' || book.category === category) &&
    [book.title[locale], book.description[locale], book.author, book.publisher].some(value => value?.toLocaleLowerCase(locale).includes(search)));
  const sorting = useGallerySort(filtered, book => ({
    title: book.title[locale], year: book.year, collection: labels[book.category],
  }));
  const reset = () => { setQuery(''); setCategory('all'); };

  if (!illustrationProjects.length) return <div className={styles.emptyState} data-illustration-empty>
    <span className={styles.emptyMark} aria-hidden="true">✳</span>
    <div><p className={styles.eyebrow}>{copy.emptyLabel}</p><h3>{copy.emptyTitle}</h3>
      <p>{copy.emptyText}</p><p className={styles.emptyNote}>{copy.emptyNote}</p></div>
  </div>;

  return <>
    <p className={styles.projectsIntro}>{copy.projectsIntro}</p>
    <div className={styles.catalogToolbar}>
      <label className={styles.searchLabel}>{labels.search}
        <input type="search" value={query} onChange={event => setQuery(event.target.value)} />
      </label>
      <GallerySortControl {...sorting} />
    </div>
    <div className={styles.filters} role="group" aria-label={copy.work}>
      {['all', ...illustrationCategories.filter(kind => illustrationProjects.some(book => book.category === kind))].map(kind =>
        <button type="button" key={kind} aria-pressed={category === kind} onClick={() => setCategory(kind)}>
          {kind === 'all' ? labels.all : labels[kind as typeof illustrationCategories[number]]}
        </button>)}
    </div>
    <p className={styles.resultCount} role="status">{sorting.items.length.toLocaleString(locale)} {labels.results}</p>
    <div className={styles.bookShelf}>
      {sorting.items.map(book => <article key={book.id} data-illustration-book={book.id}>
        <Link href={illustrationProjectPath(book.id)} className={styles.bookCard}>
          <div className={styles.coverStage}>
            <div className={styles.coverImage} style={{ aspectRatio: `${book.cover.width} / ${book.cover.height}` }}>
              <SecureImage src={book.cover.src} alt={book.cover.alt[locale]} fill objectFit="contain"
                sizes="(max-width: 700px) 80vw, (max-width: 1100px) 40vw, 330px" />
            </div>
          </div>
          <p className={styles.eyebrow}>{labels[book.category]}{book.year && ` · ${book.year}`}</p>
          <h3>{book.title[locale]}</h3>
          <p>{book.description[locale]}</p>
          <span className={styles.cardAction}>{labels.open} <span aria-hidden="true">↗</span></span>
        </Link>
      </article>)}
    </div>
    {!sorting.items.length && <div className={styles.noResults}>
      <p>{labels.noResults}</p><button className={styles.button} type="button" onClick={reset}>{labels.reset}</button>
    </div>}
  </>;
}
