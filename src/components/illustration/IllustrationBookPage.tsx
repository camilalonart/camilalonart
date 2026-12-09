'use client';

import SecureImage from '@/components/SecureImage';
import Link from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';
import { illustrationCopy, illustrationPath, illustrationProjects, illustrationProjectPath, type IllustrationProject } from '@/data/childrensIllustration';
import { illustrationBookCopy } from '@/data/illustrationBookCopy';
import IllustrationShell from './IllustrationShell';
import IllustrationGallery from './IllustrationGallery';
import styles from './ChildrensIllustration.module.css';

export default function IllustrationBookPage({ project }: { project: IllustrationProject }) {
  const { locale } = useTranslation();
  const copy = illustrationCopy[locale];
  const books = illustrationBookCopy[locale];
  const position = illustrationProjects.findIndex(book => book.id === project.id);
  const next = position >= 0 && illustrationProjects.length > 1 ? illustrationProjects[(position + 1) % illustrationProjects.length] : undefined;
  const facts = [
    { label: copy.role, value: project.role[locale] },
    { label: books.author, value: project.author },
    { label: books.publisher, value: project.publisher },
    { label: copy.year, value: project.year },
    { label: books.audience, value: project.ageRange?.[locale] },
    { label: books.languages, value: project.languages?.join(' · ') },
    { label: copy.credits, value: project.credits?.[locale] },
  ].filter(fact => fact.value !== undefined);
  return <IllustrationShell>
    <div className={styles.bookPage}>
      <Link className={styles.backLink} href={`${illustrationPath}/#illustration-projects`}>← {books.back}</Link>
      <header className={styles.bookIntroduction}>
        <div className={styles.coverStage}>
          <div className={styles.coverImage} style={{ aspectRatio: `${project.cover.width} / ${project.cover.height}` }}>
            <SecureImage src={project.cover.src} alt={project.cover.alt[locale]} fill priority objectFit="contain"
              sizes="(max-width: 700px) 85vw, 480px" />
          </div>
        </div>
        <div>
          <p className={styles.eyebrow}>{books[project.category]} · {project.kind === 'personal' ? copy.personal : copy.commissioned}</p>
          <h1>{project.title[locale]}</h1>
          <p className={styles.projectsIntro}>{project.description[locale]}</p>
          <dl className={styles.projectDetails} aria-label={books.details}>
            {facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
          </dl>
          <a className={styles.button} href="#book-illustrations">{books.illustrations}<span aria-hidden="true">↓</span></a>
          {project.links && project.links.length > 0 && <nav className={styles.bookLinks} aria-label={books.links}>
            {project.links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label[locale]} ↗</a>)}
          </nav>}
        </div>
      </header>
      {project.synopsis && <section className={styles.synopsis}>
        <h2>{books.synopsis}</h2><p>{project.synopsis[locale]}</p>
      </section>}
      <section id="book-illustrations" className={styles.bookGallery} aria-labelledby="book-illustrations-title">
        <div className={styles.sectionHeading}><h2 id="book-illustrations-title">{books.illustrations}</h2></div>
        <IllustrationGallery project={project} />
        {project.rights && <p className={styles.rights}><strong>{books.rights}: </strong>{project.rights[locale]}</p>}
      </section>
      <nav className={styles.relatedBooks} aria-label={copy.work}>
        <Link href={`${illustrationPath}/#illustration-projects`}>← {books.back}</Link>
        {next && <Link href={illustrationProjectPath(next.id)}><small>{books.more}</small><span>{next.title[locale]} →</span></Link>}
      </nav>
    </div>
  </IllustrationShell>;
}
