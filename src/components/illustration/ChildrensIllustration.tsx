'use client';

import LanguageSwitcher from '@/components/LanguageSwitcher';
import MobileMenuToggle from '@/components/MobileMenuToggle';
import SecureImage from '@/components/SecureImage';
import Link from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';
import { useMobileNavigation } from '@/hooks/useMobileNavigation';
import { illustrationCopy, illustrationProjects } from '@/data/childrensIllustration';
import { SITE_CONFIG } from '@/lib/seo';
import styles from './ChildrensIllustration.module.css';

export default function ChildrensIllustration() {
  const { locale } = useTranslation();
  const menu = useMobileNavigation(700);
  const copy = illustrationCopy[locale];
  const contactHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(copy.emailSubject)}`;

  return (
    <div className={styles.world}>
      <header className={styles.header} {...menu.containerProps}>
        <Link href="/" className={styles.wordmark}>
          <span>{copy.studio}</span>
          <span className={styles.studioLabel}>{copy.studioLabel}</span>
        </Link>
        <div className={styles.controls}>
          <LanguageSwitcher />
          <MobileMenuToggle
            ref={menu.buttonRef}
            open={menu.open}
            controls="illustration-navigation"
            breakpoint={700}
            onClick={menu.toggle}
          />
        </div>
        <nav
          id="illustration-navigation"
          className={styles.navigation}
          data-open={menu.open}
          aria-label={copy.navigation}
          onClick={menu.close}
        >
          <a href="#illustration-projects">{copy.work}</a>
          <a href="#illustration-contact">{copy.contact}</a>
        </nav>
      </header>

      <section className={styles.hero} aria-labelledby="illustration-title">
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>{copy.eyebrow}</p>
          <h1 id="illustration-title">
            {copy.title}
            <em>{copy.titleAccent}</em>
          </h1>
          <p className={styles.intro}>{copy.intro}</p>
          <p className={styles.invitation}>{copy.invitation}</p>
          <a className={styles.button} href="#illustration-projects">
            {copy.explore}<span aria-hidden="true">↘</span>
          </a>
        </div>
        <figure className={styles.paperWorld}>
          <div className={styles.scene} aria-hidden="true">
            <span className={styles.orbit} />
            <span className={styles.star}>✦</span>
            <span className={styles.smallStar}>✧</span>
            <div className={styles.book}>
              <div className={styles.leftPage}>
                <span className={styles.sun} />
                <span className={styles.farHill} />
                <span className={styles.nearHill} />
              </div>
              <div className={styles.rightPage}>
                <span className={styles.moon} />
                <span className={styles.seedling} />
                <span className={styles.paperLines} />
              </div>
            </div>
            <span className={styles.bookmark} />
            <span className={styles.dot} />
          </div>
          <figcaption>
            <span>{copy.decoration}</span>
            <small>{copy.decorationNote}</small>
          </figcaption>
        </figure>
      </section>

      <section id="illustration-projects" className={styles.projects} aria-labelledby="illustration-projects-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>{copy.chapter}</p>
          <h2 id="illustration-projects-title">{copy.projectsTitle}</h2>
        </div>
        {illustrationProjects.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyMark} aria-hidden="true">✳</span>
            <div>
              <p className={styles.eyebrow}>{copy.emptyLabel}</p>
              <h3>{copy.emptyTitle}</h3>
              <p>{copy.emptyText}</p>
              <p className={styles.emptyNote}>{copy.emptyNote}</p>
            </div>
          </div>
        ) : (
          <>
            <p className={styles.projectsIntro}>{copy.projectsIntro}</p>
            <div className={styles.projectList}>
              {illustrationProjects.map(project => (
                <article key={project.id} className={styles.project} aria-labelledby={`illustration-project-${project.id}`}>
                  <div className={styles.projectHeading}>
                    <div>
                      <p className={styles.eyebrow}>{project.kind === 'personal' ? copy.personal : copy.commissioned}</p>
                      <h3 id={`illustration-project-${project.id}`}>{project.title[locale]}</h3>
                      <p>{project.description[locale]}</p>
                    </div>
                    <dl className={styles.projectDetails}>
                      <div><dt>{copy.role}</dt><dd>{project.role[locale]}</dd></div>
                      {project.year && <div><dt>{copy.year}</dt><dd>{project.year}</dd></div>}
                      {project.credits && <div><dt>{copy.credits}</dt><dd>{project.credits[locale]}</dd></div>}
                    </dl>
                  </div>
                  <div className={styles.gallery}>
                    {project.images.map(image => (
                      <figure key={image.src}>
                        <div className={styles.imageFrame} style={{ aspectRatio: `${image.width} / ${image.height}` }}>
                          <SecureImage
                            src={image.src}
                            alt={image.alt[locale]}
                            fill
                            objectFit="contain"
                            sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1200px) 45vw, 550px"
                          />
                        </div>
                        {image.caption && <figcaption className={styles.caption}>{image.caption[locale]}</figcaption>}
                      </figure>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>

      <section id="illustration-contact" className={styles.contact} aria-labelledby="illustration-contact-title">
        <p className={styles.eyebrow}>{copy.contactChapter}</p>
        <h2 id="illustration-contact-title">{copy.contactTitle}</h2>
        <p>{copy.contactText}</p>
        <a className={styles.button} href={contactHref}>{copy.emailLabel}<span aria-hidden="true">↗</span></a>
        <a className={styles.email} href={contactHref}>{SITE_CONFIG.contact.email}</a>
      </section>

      <footer className={styles.footer}>
        <Link href="/">← {copy.home}</Link>
        <p>{copy.footer}</p>
        <span>© Camila Londoño</span>
      </footer>
    </div>
  );
}
