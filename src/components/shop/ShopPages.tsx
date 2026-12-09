'use client';

import type { ReactNode } from 'react';
import Link from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import SecureImage from '@/components/SecureImage';
import { SITE_CONFIG } from '@/lib/seo';
import { shopCopy } from '@/data/shopCopy';
import { shopDestinations, shopCountryPath, shopPath, type ShopDestination } from '@/data/shopDestinations';
import styles from './Shop.module.css';

function ShopShell({ children }: { children: ReactNode }) {
  const { locale } = useTranslation();
  const copy = shopCopy[locale];
  return <div className={styles.page}>
    <div className={styles.container}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>camilalonart.</Link>
        <nav aria-label={copy.title}><Link href={`${shopPath}/`}>{copy.countryNav}</Link><LanguageSwitcher isDark /></nav>
      </header>
      {children}
      <footer className={styles.footer}>
        <Link href="/">{copy.home} <span aria-hidden="true">↗</span></Link>
        <p>{copy.footer}</p>
        <a href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(copy.emailSubject)}`}>{copy.contact}</a>
        <span>© Camila Londoño</span>
      </footer>
    </div>
  </div>;
}

export function ShopIndex() {
  const { locale } = useTranslation();
  const copy = shopCopy[locale];
  return <ShopShell>
    <section className={styles.hero} aria-labelledby="shop-heading">
      <div>
        <p className={styles.eyebrow}>{copy.eyebrow}</p>
        <h1 id="shop-heading">{copy.heroTitle}<em>{copy.heroEmphasis}</em></h1>
        <p className={styles.intro}>{copy.intro}</p>
        <a className={styles.button} href="#shop-countries">{copy.countryNav}<span aria-hidden="true">↓</span></a>
      </div>
      <figure className={styles.artwork}>
        <div className={styles.frame}>
          <SecureImage src="/images/art/traditionalArt/Carrying Home/CarryingHome.webp" alt={copy.artwork}
            fill priority objectFit="contain" showWatermark={false} sizes="(max-width: 760px) 65vw, 350px" />
        </div>
        <figcaption>{copy.artwork}<span>{copy.artworkNote}</span></figcaption>
      </figure>
    </section>
    <section id="shop-countries" className={styles.countries} aria-labelledby="country-heading">
      <p className={styles.eyebrow}>01 / {copy.countryNav}</p>
      <h2 id="country-heading">{copy.choose}</h2>
      <p className={styles.muted}>{copy.chooseNote}</p>
      <div className={styles.grid}>
        {shopDestinations.map(country => <Link key={country.slug} href={shopCountryPath(country.slug)}
          className={styles.country} data-shop-country={country.slug}>
          <span className={styles.code} aria-hidden="true">{country.code}</span>
          <h3>{country.name[locale]}</h3>
          <span className={styles.countryAction}>{country.provider ? copy.ready : copy.soon}<span aria-hidden="true">↗</span></span>
        </Link>)}
      </div>
      <div className={styles.help}>
        <div><h3>{copy.missing}</h3><p>{copy.missingText}</p><a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a></div>
        <details><summary>{copy.how}</summary><ol>{copy.steps.map(step => <li key={step}>{step}</li>)}</ol></details>
      </div>
    </section>
  </ShopShell>;
}

export function ShopCountry({ country }: { country: ShopDestination }) {
  const { locale } = useTranslation();
  const copy = shopCopy[locale];
  const provider = country.provider;
  return <ShopShell>
    <section className={styles.destination} aria-labelledby="destination-heading" data-shop-destination={country.slug}>
      <Link href={`${shopPath}/`} className={styles.back}>← {copy.change}</Link>
      <p className={styles.eyebrow}>{copy.countryEyebrow} / {country.code}</p>
      <h1 id="destination-heading">{country.name[locale]}</h1>
      <div className={styles.destinationPanel}>
        <span className={styles.badge}>{provider ? provider.name : copy.soon}</span>
        <h2>{provider ? copy.readyTitle : copy.pendingTitle}</h2>
        <p>{provider ? copy.readyText : copy.pendingText}</p>
        {provider ? <>
          <a className={styles.button} href={provider.url} rel="noreferrer" data-shop-outbound>
            {copy.continue}<span aria-hidden="true">↗</span>
          </a>
          <span className={styles.hostname}>{new URL(provider.url).hostname}</span>
          <p className={styles.notice}>{copy.externalNote}</p>
        </> : <a className={styles.button} href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(`${copy.emailSubject} — ${country.name[locale]}`)}`}>
          {copy.contact}<span aria-hidden="true">↗</span>
        </a>}
      </div>
    </section>
  </ShopShell>;
}
