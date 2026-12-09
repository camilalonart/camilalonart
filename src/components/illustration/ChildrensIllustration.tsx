'use client';

import { useTranslation } from '@/i18n/TranslationContext';
import { illustrationCopy } from '@/data/childrensIllustration';
import { illustrationBookCopy } from '@/data/illustrationBookCopy';
import IllustrationShell from './IllustrationShell';
import IllustrationCatalog from './IllustrationCatalog';
import styles from './ChildrensIllustration.module.css';

export default function ChildrensIllustration() {
  const { locale } = useTranslation();
  const copy = illustrationCopy[locale];
  const books = illustrationBookCopy[locale];

  return (
    <IllustrationShell>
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
        <IllustrationCatalog />
      </section>
      <section className={styles.approach} aria-labelledby="illustration-approach-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>02 / {copy.studioLabel}</p>
          <h2 id="illustration-approach-title">{books.approach}</h2>
          <p className={styles.projectsIntro}>{books.approachIntro}</p>
        </div>
        <div className={styles.scopeGrid}>
          {[
            { symbol: '◒', title: books.scope1, text: books.scope1Text },
            { symbol: '✳', title: books.scope2, text: books.scope2Text },
            { symbol: '✦', title: books.scope3, text: books.scope3Text },
          ].map(item => <article key={item.title}><span aria-hidden="true">{item.symbol}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </div>
      </section>
      <section id="illustration-process" className={styles.projects} aria-labelledby="illustration-process-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>03 / {books.process}</p>
          <h2 id="illustration-process-title">{books.processTitle}</h2>
          <p className={styles.projectsIntro}>{books.processIntro}</p>
        </div>
        <ol className={styles.processSteps}>
          {[
            { title: books.step1, text: books.step1Text }, { title: books.step2, text: books.step2Text },
            { title: books.step3, text: books.step3Text }, { title: books.step4, text: books.step4Text },
          ].map((item, index) => <li key={item.title}><span aria-hidden="true">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></li>)}
        </ol>
        <div className={styles.faq}>
          <h3>{books.faqTitle}</h3>
          {[
            { question: books.faq1, answer: books.answer1 }, { question: books.faq2, answer: books.answer2 },
            { question: books.faq3, answer: books.answer3 }, { question: books.faq4, answer: books.answer4 },
          ].map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}
        </div>
      </section>
    </IllustrationShell>
  );
}
