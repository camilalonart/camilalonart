'use client';

import { SortableGallery } from '@/components/GallerySorting';

import React, { useState, useEffect, useCallback } from 'react';
import styled, { keyframes, css } from 'styled-components';
import Image from 'next/image';
import Link from '@/i18n/LocalizedLink';
import data, { type Collection, type Painting, COLLECTIONS_ORDER, localizedMaterials, localizedThoughts, localizedDescription, localizedBio } from '../../data/artPortfolio';
import ContactForm from '../ContactForm';
import { useTranslation } from '../../i18n/TranslationContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useDialog } from '@/hooks/useDialog';
import ArtNav from './ArtNav';
import ResponsiveImage from '@/components/ResponsiveImage';

// ─── Palette ────────────────────────────────────────────────────────────────
const C = {
  bg: '#080808',
  surface: '#101010',
  border: '#1E1E1E',
  gold: '#C8A87A',
  goldLight: '#E5D4B3',
  text: '#F0EDE8',
  muted: '#9A958D',
  dim: '#3A3835',
  white: '#FFFFFF',
};

// ─── Animations ─────────────────────────────────────────────────────────────
const fadeIn = keyframes`from{opacity:0}to{opacity:1}`;
const fadeUp = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const slideIn = keyframes`from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}`;

// ─── Site wrapper ────────────────────────────────────────────────────────────
const Site = styled.div`
  background: ${C.bg};
  color: ${C.text};
  min-height: 100vh;
  font-family: var(--font-cormorant), 'Cormorant Garamond', serif;
  -webkit-font-smoothing: antialiased;

  * { box-sizing: border-box; }
`;


// ─── Hero ────────────────────────────────────────────────────────────────────
const Hero = styled.section`
  position: relative;
  height: 100svh;
  min-height: 600px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  overflow: hidden;
  padding-bottom: clamp(3rem, 6vw, 6rem);
`;

const HeroBg = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(8,8,8,0.15) 0%,
    rgba(8,8,8,0.5) 60%,
    rgba(8,8,8,0.92) 100%
  );
  z-index: 1;
`;

const HeroImgWrap = styled.div`
  position: absolute;
  inset: 0;

  img { object-fit: cover; object-position: center 30%; }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  text-align: center;
  animation: ${fadeUp} 1.1s ease both;
  animation-delay: 0.2s;
`;

const ArtistName = styled.h1`
  font-size: clamp(2rem, 8vw, 9rem);
  font-weight: 300;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${C.text};
  line-height: 0.95;
  margin: 0 0 1.2rem;
  word-break: break-word;
  padding: 0 0.5rem;
  max-width: 95vw;
  overflow: hidden;
  text-overflow: ellipsis;

  @media (max-width: 1024px) {
    font-size: clamp(1.5rem, 10vw, 4rem);
    padding: 0 0.3rem;
    letter-spacing: 0.08em;
  }

  @media (max-width: 768px) {
    font-size: clamp(1.3rem, 8vw, 3rem);
    letter-spacing: 0.05em;
    padding: 0 0.2rem;
  }

  @media (max-width: 640px) {
    font-size: clamp(1.2rem, 7vw, 2.4rem);
    letter-spacing: 0.04em;
    padding: 0 0.2rem;
    word-spacing: 9999px;
  }

  @media (max-width: 530px) {
    font-size: clamp(0.8rem, 6vw, 2rem);
    letter-spacing: 0.03em;
    padding: 0 0.15rem;
  }
`;

const HeroRule = styled.div`
  width: 48px;
  height: 1px;
  background: ${C.gold};
  margin: 0 auto 1.2rem;
`;

const HeroTagline = styled.p`
  font-size: clamp(1rem, 2vw, 1.3rem);
  font-style: italic;
  font-weight: 300;
  color: rgba(240,237,232,0.7);
  letter-spacing: 0.04em;
  margin: 0;
`;

const ScrollCue = styled.div`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  animation: ${fadeIn} 2s ease 1.5s both;

  span {
    font-family: var(--font-montserrat), sans-serif;
    font-size: 0.55rem;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: ${C.muted};
  }
`;

const ScrollLine = styled.div`
  width: 1px;
  height: 40px;
  background: linear-gradient(to bottom, ${C.gold}, transparent);
`;

// ─── Sections ────────────────────────────────────────────────────────────────
const Section = styled.section`
  padding: clamp(4rem, 8vw, 8rem) clamp(1.5rem, 5vw, 5rem);
  border-top: 1px solid ${C.border};
`;

const SectionEyebrow = styled.p`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.58rem;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: ${C.gold};
  margin: 0 0 1rem;
`;

const SectionTitle = styled.h2`
  font-size: clamp(2.2rem, 5vw, 4.5rem);
  font-weight: 300;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${C.text};
  line-height: 1;
  margin: 0 0 0.75rem;
`;

const CollectionTitleLink = styled(Link)`
  font-size: clamp(2.2rem, 5vw, 4.5rem);
  font-weight: 300;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${C.text};
  line-height: 1;
  margin: 0 0 0.75rem;
  text-decoration: none;
  display: inline-block;
  transition: color 0.3s ease;

  &:hover {
    color: ${C.gold};
  }
`;

const SectionMeta = styled.p`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.6rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: ${C.muted};
  margin: 0 0 1.5rem;
`;

const SectionDesc = styled.p`
  font-size: clamp(1rem, 1.8vw, 1.2rem);
  font-style: italic;
  font-weight: 300;
  color: ${C.muted};
  max-width: 640px;
  line-height: 1.8;
  margin: 0 0 3.5rem;
`;

// ─── Painting grid ───────────────────────────────────────────────────────────
const PaintingGrid = styled.div`
  columns: 2 320px;
  column-gap: 3px;

  @media (max-width: 500px) { columns: 1; }
`;

// ─── Collection grid (with always-visible titles) ──────────────────────────────
const CollectionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 2rem;
  max-width: 100%;

  @media (max-width: 768px) { grid-template-columns: repeat(3, 1fr); }
`;

const CollectionCard = styled(Link)`
  position: relative;
  cursor: pointer;
  overflow: hidden;
  aspect-ratio: 3/4;
  background: ${C.surface};
  display: block;
  text-decoration: none;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.65s cubic-bezier(0.4,0,0.2,1);
    user-select: none;
    pointer-events: none;
    -webkit-user-drag: none;
  }

  &:hover img { transform: scale(1.05); }
`;

const PaintingCard = styled.article`
  break-inside: avoid;
  margin-bottom: 3px;
  position: relative;
  cursor: pointer;
  overflow: hidden;

  &:hover .card-overlay { opacity: 1; }
  &:hover img { transform: scale(1.03); }
`;

const PaintingImgWrap = styled.div`
  position: relative;
  width: 100%;
  background: ${C.surface};

  img {
    display: block;
    width: 100%;
    height: auto;
    transition: transform 0.65s cubic-bezier(0.4,0,0.2,1);
    user-select: none;
    pointer-events: none;
    -webkit-user-drag: none;
  }
`;

const CardOverlay = styled.div.attrs({ className: 'card-overlay' })`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-end;
  padding: 1.5rem;
  background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 60%, transparent);
  pointer-events: none;
`;

const CollectionCardOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.45);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 1.5rem;
  pointer-events: none;

  @media (max-width: 768px) { display: none; }
`;

const CardTitle = styled.h3`
  font-size: 1.15rem;
  font-weight: 400;
  letter-spacing: 0.03em;
  color: ${C.text};
  margin: 0 0 0.2rem;
  text-transform: none;
`;

const CollectionCardTitle = styled.h3`
  font-size: clamp(1.3rem, 3vw, 1.8rem);
  font-weight: 400;
  letter-spacing: 0.04em;
  color: ${C.text};
  margin: 0;
  text-transform: none;
  text-align: left;
`;

const CardMeta = styled.p`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.58rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: ${C.gold};
  margin: 0;
`;

// ─── Lightbox ────────────────────────────────────────────────────────────────
const LightboxBackdrop = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  background: rgba(3,3,3,0.97);
  z-index: 9000;
  display: ${p => p.$open ? 'flex' : 'none'};
  flex-direction: row;
  animation: ${p => p.$open ? css`${fadeIn} 0.25s ease` : 'none'};

  @media (max-width: 800px) { flex-direction: column; }
`;

const LightboxImg = styled.div`
  flex: 1;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem 5rem;
  min-height: 0;

  @media (max-width: 800px) {
    padding: 4rem 1rem 1rem;
    flex: 0 0 55vh;
  }
`;

const LightboxImgInner = styled.div`
  position: relative;
  max-width: 100%;
  max-height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const LightboxImgActual = styled(ResponsiveImage)`
  width: auto;
  height: auto;
  max-width: min(70vw, 900px);
  max-height: 80vh;
  object-fit: contain;
  display: block;
  user-select: none;
  pointer-events: none;
  -webkit-user-drag: none;

  @media (max-width: 800px) {
    max-width: 90vw;
    max-height: 50vh;
  }
`;

const ImgWatermark = styled.div`
  position: absolute;
  bottom: 0.6rem;
  right: 0.6rem;
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.55rem;
  letter-spacing: 0.2em;
  color: rgba(200, 168, 122, 0.8);
  background: rgba(0,0,0,0.5);
  padding: 0.2rem 0.5rem;
  pointer-events: none;
  user-select: none;
`;

const ThumbnailRow = styled.div`
  position: absolute;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
`;

const Thumb = styled.button<{ $active: boolean }>`
  width: 44px;
  height: 30px;
  padding: 0;
  border: 1px solid ${p => p.$active ? C.gold : C.dim};
  background: none;
  cursor: pointer;
  overflow: hidden;
  transition: border-color 0.2s;
  opacity: ${p => p.$active ? 1 : 0.5};

  img { width: 100%; height: 100%; object-fit: cover; display: block; }
`;

const LightboxInfo = styled.div`
  width: 340px;
  flex-shrink: 0;
  padding: 5rem 2.5rem 2.5rem;
  border-left: 1px solid ${C.border};
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 800px) {
    width: 100%;
    border-left: none;
    border-top: 1px solid ${C.border};
    padding: 1.5rem;
    flex-direction: column;
    align-items: flex-start;
    gap: 2rem;
    overflow-x: hidden;
  }
`;

const InfoHandle = styled.p`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.6rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: ${C.gold};
  margin: 0 0 2rem;
`;

const InfoTitle = styled.h2`
  font-size: clamp(1.6rem, 3vw, 2.4rem);
  font-weight: 300;
  letter-spacing: 0.04em;
  text-transform: none;
  color: ${C.text};
  margin: 0 0 1.5rem;
  line-height: 1.15;
`;

const InfoMeta = styled.dl`
  display: grid;
  grid-template-columns: auto 1fr;
  column-gap: 1.5rem;
  row-gap: 0.6rem;
  margin: 0 0 2rem;
`;

const MetaKey = styled.dt`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.55rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: ${C.muted};
  line-height: 1.6;
`;

const MetaVal = styled.dd`
  font-size: 0.95rem;
  font-style: italic;
  color: ${C.text};
  opacity: 0.85;
  margin: 0;
  line-height: 1.6;
`;

const ThoughtsToggle = styled.button`
  background: none;
  border: none;
  padding: 0;
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.6rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: ${C.gold};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  transition: opacity 0.2s;

  &:hover { opacity: 0.7; }
`;

const ThoughtsText = styled.p<{ $open: boolean }>`
  font-size: 1rem;
  font-style: italic;
  font-weight: 300;
  color: ${C.muted};
  line-height: 1.85;
  margin: 0;
  max-height: ${p => p.$open ? '500px' : '0'};
  overflow: hidden;
  transition: max-height 0.4s ease;
  animation: ${p => p.$open ? css`${fadeUp} 0.3s ease` : 'none'};
`;

const LightboxNav = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 2.5rem;
  padding-top: 2rem;
  border-top: 1px solid ${C.border};

  @media (max-width: 800px) { display: none; }
`;

const NavBtn = styled.button<{ $disabled?: boolean }>`
  background: none;
  border: 1px solid ${p => p.$disabled ? C.dim : C.border};
  color: ${p => p.$disabled ? C.dim : C.muted};
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  cursor: ${p => p.$disabled ? 'not-allowed' : 'pointer'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  transition: border-color 0.2s, color 0.2s;

  &:hover:not(:disabled) { border-color: ${C.gold}; color: ${C.gold}; }
`;

const NavCounter = styled.span`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.6rem;
  letter-spacing: 0.2em;
  color: ${C.muted};
  flex: 1;
  text-align: center;
`;

const CloseBtn = styled.button`
  position: fixed;
  top: 1.25rem;
  right: 1.25rem;
  z-index: 9001;
  background: none;
  border: 1px solid ${C.border};
  color: ${C.muted};
  width: 2.75rem;
  height: 2.75rem;
  font-size: 1.3rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.2s, color 0.2s;

  &:hover { border-color: ${C.gold}; color: ${C.gold}; }
  &:focus-visible { outline: 2px solid ${C.gold}; outline-offset: 2px; }
`;

// ─── About ───────────────────────────────────────────────────────────────────
const AboutSection = styled(Section)`
  background: rgb(230, 230, 228);
  color: #080808;
`;

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(2rem, 5vw, 6rem);
  align-items: start;

  @media (max-width: 700px) { grid-template-columns: 1fr; }
`;

const AboutPhoto = styled.div`
  position: relative;
  aspect-ratio: 3/4;
  overflow: hidden;
  background: ${C.surface};

  img { object-fit: cover; object-position: center top; }
`;

const AboutText = styled.div`
  padding-top: 1rem;
`;

const BioP = styled.p`
  font-size: clamp(1rem, 1.8vw, 1.2rem);
  font-weight: 300;
  line-height: 1.9;
  color: #333333;
  margin: 0 0 1.25rem;

  &:first-child { color: #080808; font-style: italic; }
`;

const AboutEyebrow = styled(SectionEyebrow)`
  color: #666666;
`;

const AboutTitle = styled(SectionTitle)`
  color: #080808;
`;

const InstagramLinks = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-top: 2.5rem;
  padding-top: 2rem;
  border-top: 1px solid ${C.border};
`;

const IgLink = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.62rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #333333;
  text-decoration: none;
  border: 1px solid #999999;
  padding: 0.6rem 1.1rem;
  transition: border-color 0.2s, color 0.2s, background-color 0.2s;

  &:hover {
    border-color: #333333;
    color: ${C.text};
    background-color: rgba(0,0,0,0.05);
  }
`;

const IgIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="2" width="20" height="20" rx="5"/>
    <circle cx="12" cy="12" r="5"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

// ─── Other projects ──────────────────────────────────────────────────────────
const ProjectsGrid = styled.div`
  columns: 3 200px;
  column-gap: 3px;

  @media (max-width: 500px) { columns: 2; }
`;

const ProjectsButtonGroup = styled.div`
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  margin-top: 2rem;

  @media (max-width: 600px) {
    gap: 1rem;
  }
`;

const ProjectsButton = styled(Link)`
  flex: 1;
  min-width: 200px;
  padding: 2rem;
  border: 1px solid ${C.border};
  background: transparent;
  color: ${C.text};
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: left;
  text-decoration: none;
  display: block;

  &:hover {
    border-color: ${C.gold};
    background: rgba(200, 168, 122, 0.05);
  }

  p {
    margin: 0;
    font-family: var(--font-montserrat), sans-serif;
    font-size: 0.6rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: ${C.muted};
  }

  h3 {
    font-size: 1.5rem;
    font-weight: 300;
    letter-spacing: 0.04em;
    margin: 0.5rem 0 0;
    color: ${C.text};
  }
`;

// ─── Selected Works ───────────────────────────────────────────────────────────
const SelectedWorksGrid = styled.div`
  columns: 7 85px;
  column-gap: 2px;

  @media (max-width: 1200px) { columns: 6 75px; }
  @media (max-width: 768px) {
    columns: 4 65px;
    & > *:nth-child(n+17) { display: none; }
  }
  @media (max-width: 500px) {
    columns: 3 60px;
    & > *:nth-child(n+10) { display: none; }
  }
`;

const SelectedWorkCard = styled(Link)`
  break-inside: avoid;
  margin-bottom: 2px;
  position: relative;
  cursor: pointer;
  overflow: hidden;
  aspect-ratio: 1;
  display: block;
  text-decoration: none;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s cubic-bezier(0.4,0,0.2,1);
    user-select: none;
    pointer-events: none;
    -webkit-user-drag: none;
  }

  &:hover img { transform: scale(1.08); }
`;

// ─── Footer ──────────────────────────────────────────────────────────────────
const Footer = styled.footer`
  border-top: 1px solid ${C.border};
  background: ${C.bg};
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: clamp(2rem, 5vw, 4rem);
  padding: clamp(3rem, 6vw, 5rem) clamp(1.5rem, 5vw, 5rem);

  @media (max-width: 768px) { grid-template-columns: 1fr 1fr; }
  @media (max-width: 480px) { grid-template-columns: 1fr; }
`;

const FooterCol = styled.div``;

const FooterArtistName = styled.p`
  font-size: clamp(1.1rem, 2vw, 1.5rem);
  font-weight: 300;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${C.text};
  margin: 0 0 0.2rem;
`;

const FooterArtistFullName = styled.p`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.54rem;
  letter-spacing: 0.12em;
  color: ${C.gold};
  opacity: 0.85;
  margin: 0 0 0.6rem;
  font-style: italic;
`;

const FooterKeywordsStrip = styled.div`
  border-top: 1px solid ${C.border};
  padding: 1rem clamp(1.5rem, 5vw, 5rem);
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.5rem;
  letter-spacing: 0.14em;
  color: ${C.muted};
  line-height: 1.8;
`;

const FooterColHeading = styled.p`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.55rem;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: ${C.gold};
  margin: 0 0 1.2rem;
`;

const FooterMeta = styled.p`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.56rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${C.muted};
  margin: 0 0 0.3rem;
`;

const FooterMediums = styled.p`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.54rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${C.muted};
  margin: 1rem 0 0;
`;

const FooterNavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
`;

const FooterNavLink = styled(Link)`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.56rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${C.muted};
  text-decoration: none;
  transition: color 0.2s;

  &:hover { color: ${C.gold}; }
`;

const FooterSocialLink = styled.a`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.56rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${C.muted};
  text-decoration: none;
  transition: color 0.2s;
  display: flex;
  align-items: center;
  gap: 0.45rem;

  &:hover { color: ${C.gold}; }
`;

const FooterEmailLink = styled.a`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.54rem;
  letter-spacing: 0.12em;
  color: ${C.muted};
  text-decoration: none;
  display: block;
  margin-bottom: 1.2rem;
  transition: color 0.2s;

  &:hover { color: ${C.gold}; }
`;

const FooterBottom = styled.div`
  border-top: 1px solid ${C.border};
  padding: 1.2rem clamp(1.5rem, 5vw, 5rem);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.8rem;
`;

const FooterText = styled.p`
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.52rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: ${C.muted};
  margin: 0;
`;

const FooterGold = styled.span`
  color: ${C.gold};
`;

// ─── Contact Section ────────────────────────────────────────────────────────
const ContactSection = styled(Section)`
  background: ${C.surface};
  border-top: 1px solid ${C.border};
`;

const ContactContent = styled.div`
  max-width: 700px;
`;

const ContactTitle = styled(SectionTitle)``;

const ContactDescription = styled.p`
  font-size: 1.05rem;
  font-weight: 300;
  line-height: 1.8;
  color: ${C.muted};
  margin: 1.5rem 0 2.5rem;
`;

const ContactFormWrapper = styled.div`
  background: ${C.bg};
  padding: 2rem;
  border: 1px solid ${C.border};
  border-radius: 4px;

  @media (max-width: 600px) {
    padding: 1.5rem;
  }
`;

// ─── Types ───────────────────────────────────────────────────────────────────
interface ModalState {
  painting: Painting;
  siblings: Painting[];
  siblingIndex: number;
  imageIndex: number;
  thoughtsOpen: boolean;
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function ArtPortfolio() {
  const { t, locale } = useTranslation();
  const [modal, setModal] = useState<ModalState | null>(null);
  const dialogRef = useDialog(modal !== null, () => setModal(null));

  // Keyboard navigation
  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setModal(null); return; }
      if (e.key === 'ArrowRight') navigate(1);
      if (e.key === 'ArrowLeft') navigate(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal]);

  const openPainting = useCallback(
    (painting: Painting, siblings: Painting[]) => {
      setModal({
        painting,
        siblings,
        siblingIndex: siblings.indexOf(painting),
        imageIndex: 0,
        thoughtsOpen: false,
      });
    },
    []
  );

  const navigate = useCallback((dir: 1 | -1) => {
    setModal(prev => {
      if (!prev) return prev;
      const next = prev.siblingIndex + dir;
      if (next < 0 || next >= prev.siblings.length) return prev;
      return {
        ...prev,
        painting: prev.siblings[next],
        siblingIndex: next,
        imageIndex: 0,
        thoughtsOpen: false,
      };
    });
  }, []);

  const heroImage = '/images/art/traditionalArt/Carrying Home/We.webp';

  const sortedCollections = [...data.collections].sort((a, b) => {
    const aIndex = COLLECTIONS_ORDER.indexOf(a.id);
    const bIndex = COLLECTIONS_ORDER.indexOf(b.id);
    return aIndex - bIndex;
  });

  return (
    <Site>
      <ArtNav />

      {/* ── Hero ── */}
      <Hero>
        <HeroImgWrap>
          <Image
            src={heroImage}
            alt={t('artContent.gallery.featuredArt')}
            fill
            priority
            sizes="100vw"
            draggable={false}
          />
        </HeroImgWrap>
        <HeroBg />
        <HeroContent>
          <ArtistName>CamilaLonart</ArtistName>
          <HeroRule />
          <HeroTagline>{t('art.fineArtist')}</HeroTagline>
          <br/>
        </HeroContent>
        <ScrollCue aria-hidden="true">
          <ScrollLine />
          <span>{t('art.scroll')}</span>
        </ScrollCue>
      </Hero>

      {/* ── Selected Works ── */}
      <Section>
        <SelectedWorksGrid>
          {data.selectedWorks.map(work => (
            <SelectedWorkCard
              key={work.id}
              href={`/art/${work.collectionId}/${work.paintingId}`}
            >
              <ResponsiveImage
                src={work.image}
                alt={t('artContent.gallery.selectedWork')}
                loading="lazy"
                sizes="auto, (max-width: 500px) 33vw, (max-width: 768px) 25vw, (max-width: 1200px) 17vw, 15vw"
                draggable={false}
                onContextMenu={e => e.preventDefault()}
              />
            </SelectedWorkCard>
          ))}
        </SelectedWorksGrid>
      </Section>

      {/* ── Other projects ── */}
      <Section id="other-work">
        <SectionEyebrow>{t('art.explore')}</SectionEyebrow>
        <ProjectsButtonGroup>
          <ProjectsButton href="/art/collections">
            <p>{t('art.current')}</p>
            <h3>{t('nav.collections')}</h3>
          </ProjectsButton>
          <ProjectsButton href="/art/early-first-paintings">
            <p>{t('art.archival')}</p>
            <h3>{t('art.earlyFirstPaintings')}</h3>
          </ProjectsButton>
          <ProjectsButton href="/art/collaborations">
            <p>{t('art.creative')}</p>
            <h3>{t('nav.collaborations')}</h3>
          </ProjectsButton>
        </ProjectsButtonGroup>
      </Section>

      {/* ── Collections ── */}
      <div id="collections">
        {sortedCollections.map((col: Collection, i: number) => (
          <Section key={col.id}>
            <SectionEyebrow>{t('art.collection')} {String(i + 1).padStart(2, '0')}</SectionEyebrow>
            <CollectionTitleLink href={`/art/${col.id}`}>{col.name}</CollectionTitleLink>
            <SectionMeta>{col.period}</SectionMeta>
            {col.description && <SectionDesc>{localizedDescription(col, locale)}</SectionDesc>}
            <SortableGallery items={col.paintings} dark getMetadata={painting => ({
              title: painting.title, year: painting.year, medium: localizedMaterials(painting.materials, locale),
            })}>{paintings => <CollectionGrid>
              {paintings.map(p => (
                <CollectionCard
                  key={p.id}
                  href={`/art/${col.id}/${p.id}`}
                  aria-label={`${t('artContent.common.view')} ${p.title}, ${p.year}`}
                >
                  <ResponsiveImage
                    src={p.images[0]}
                    alt={`${p.title}: ${localizedMaterials(p.materials, locale)}`}
                    loading="lazy"
                    sizes="auto, (max-width: 768px) 33vw, 25vw"
                    draggable={false}
                    onContextMenu={e => e.preventDefault()}
                  />
                  <CollectionCardOverlay>
                    <CollectionCardTitle>{p.title}</CollectionCardTitle>
                  </CollectionCardOverlay>
                </CollectionCard>
              ))}
            </CollectionGrid>}</SortableGallery>
          </Section>
        ))}
      </div>

      {/* ── About ── */}
      <AboutSection id="about">
        <AboutEyebrow>{t('art.theArtist')}</AboutEyebrow>
        <AboutTitle>{t('art.aboutTitle')}</AboutTitle>
        <AboutGrid>
          {data.about.photoSrc && (
            <AboutPhoto>
              <Image
                src={data.about.photoSrc}
                alt="Camila Londoño"
                fill
                sizes="(max-width: 700px) 100vw, 45vw"
              />
            </AboutPhoto>
          )}
          <AboutText>
            {localizedBio(data.about, locale).map((para, i) => (
              <BioP key={i}>{para}</BioP>
            ))}
            <InstagramLinks>
              <IgLink
                href={data.about.instagram1Url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram: ${data.about.instagram1Handle}`}
              >
                <IgIcon />
                {data.about.instagram1Handle}
              </IgLink>
              <IgLink
                href={data.about.instagram2Url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram: ${data.about.instagram2Handle}`}
              >
                <IgIcon />
                {data.about.instagram2Handle}
              </IgLink>
            </InstagramLinks>
          </AboutText>
        </AboutGrid>
      </AboutSection>

      {/* ── Contact ── */}
      <ContactSection id="contact-section" role="region" aria-label={t('artContent.contact.camila')}>
        <ContactContent>
          <SectionEyebrow>{t('nav.contact')}</SectionEyebrow>
          <ContactTitle>{t('art.contact.heading')}</ContactTitle>
          <ContactDescription>
            {t('art.contact.portfolioDescription')}
          </ContactDescription>
          <ContactFormWrapper role="form" aria-label={t('artContent.contact.form')}>
            <ContactForm service="art-inquiry" />
          </ContactFormWrapper>
        </ContactContent>
      </ContactSection>

      {/* ── Footer ── */}
      <Footer>
        <FooterGrid>
          <FooterCol>
            <FooterArtistName>Camila Londoño</FooterArtistName>
            <FooterArtistFullName>{t('art.footer.fullName')}</FooterArtistFullName>
            <FooterMeta>{t('art.footer.locations')}</FooterMeta>
            <FooterMeta>{t('art.fineArtist')}</FooterMeta>
            <FooterMediums>{t('art.footer.mediums')}</FooterMediums>
          </FooterCol>

          <FooterCol>
            <FooterColHeading>{t('art.explore')}</FooterColHeading>
            <FooterNavList>
              <li><FooterNavLink href="/art/collections">{t('art.traditional.collections')}</FooterNavLink></li>
              <li><FooterNavLink href="/art/all-paintings">{t('art.traditional.allPaintings')}</FooterNavLink></li>
              <li><FooterNavLink href="/art/early-first-paintings">{t('art.traditional.earlyPaintings')}</FooterNavLink></li>
              <li><FooterNavLink href="/art/collaborations">{t('art.traditional.collaborations')}</FooterNavLink></li>
              <li><FooterNavLink href="/art/about">{t('art.aboutTheArtist')}</FooterNavLink></li>
              <li><FooterNavLink href="/art#contact-section">{t('art.contact.commissionRequest')}</FooterNavLink></li>
            </FooterNavList>
          </FooterCol>

          <FooterCol>
            <FooterColHeading>{t('nav.contact')}</FooterColHeading>
            <FooterEmailLink href="mailto:bycamilalonart@gmail.com">
              bycamilalonart@gmail.com
            </FooterEmailLink>
            <FooterNavList>
              <li>
                <FooterSocialLink href={data.about.instagram1Url} target="_blank" rel="noopener noreferrer">
                  <IgIcon />{data.about.instagram1Handle}
                </FooterSocialLink>
              </li>
              <li>
                <FooterSocialLink href={data.about.instagram2Url} target="_blank" rel="noopener noreferrer">
                  <IgIcon />{data.about.instagram2Handle}
                </FooterSocialLink>
              </li>
              <li>
                <FooterSocialLink href="https://www.behance.net/camilalonart" target="_blank" rel="noopener noreferrer">
                  Behance
                </FooterSocialLink>
              </li>
            </FooterNavList>
          </FooterCol>
        </FooterGrid>

        <FooterKeywordsStrip>
          {t('art.footer.keywords')}
        </FooterKeywordsStrip>

        <FooterBottom>
          <FooterText>
            © {new Date().getFullYear()} <FooterGold>Camila Londoño</FooterGold> · <FooterGold>{t('art.footer.fullName')}</FooterGold>. {t('art.allRightsReserved')}
          </FooterText>
          <FooterText>
            <FooterGold>@camilalonart</FooterGold>
          </FooterText>
        </FooterBottom>
      </Footer>

      {/* ── Lightbox ── */}
      {modal && (
        <LightboxBackdrop
          ref={dialogRef}
          tabIndex={-1}
          $open
          role="dialog"
          aria-modal
          aria-label={modal.painting.title}
        >
          <div style={{ position: 'absolute', top: '1rem', right: '5rem', zIndex: 2 }}>
            <LanguageSwitcher isDark />
          </div>
          <CloseBtn
            onClick={() => setModal(null)}
            aria-label={t('common.close')}
          >
            ×
          </CloseBtn>

          <LightboxImg>
            <LightboxImgInner>
              <LightboxImgActual
                src={modal.painting.images[modal.imageIndex]}
                alt={`${modal.painting.title}: ${localizedMaterials(modal.painting.materials, locale)}, ${modal.painting.year}`}
                sizes="(max-width: 800px) 90vw, (max-width: 1286px) 70vw, 900px"
                onContextMenu={e => e.preventDefault()}
                draggable={false}
              />
              <ImgWatermark>@camilalonart</ImgWatermark>
            </LightboxImgInner>

            {modal.painting.images.length > 1 && (
              <ThumbnailRow>
                {modal.painting.images.map((src, i) => (
                  <Thumb
                    key={i}
                    $active={i === modal.imageIndex}
                    onClick={() => setModal(m => m ? { ...m, imageIndex: i } : m)}
                    aria-label={`${t('artContent.common.viewImage')} ${i + 1}`}
                  >
                    <ResponsiveImage src={src} alt="" sizes="44px" />
                  </Thumb>
                ))}
              </ThumbnailRow>
            )}
          </LightboxImg>

          <LightboxInfo>
            <InfoHandle>@camilalonart</InfoHandle>
            <InfoTitle>{modal.painting.title}</InfoTitle>
            <InfoMeta>
              <MetaKey>{t('art.year')}</MetaKey>
              <MetaVal>{modal.painting.year}</MetaVal>
              <MetaKey>{t('art.materials')}</MetaKey>
              <MetaVal>{localizedMaterials(modal.painting.materials, locale)}</MetaVal>
              <MetaKey>{t('art.size')}</MetaKey>
              <MetaVal>{modal.painting.size}</MetaVal>
            </InfoMeta>

            {modal.painting.thoughts && (
              <>
                <ThoughtsToggle
                  onClick={() => setModal(m => m ? { ...m, thoughtsOpen: !m.thoughtsOpen } : m)}
                  aria-expanded={modal.thoughtsOpen}
                >
                  {t('art.artistStatement')}
                  <span>{modal.thoughtsOpen ? '−' : '+'}</span>
                </ThoughtsToggle>
                <ThoughtsText $open={modal.thoughtsOpen}>
                  {localizedThoughts(modal.painting, locale)}
                </ThoughtsText>
              </>
            )}

            <LightboxNav>
              <NavBtn
                onClick={() => navigate(-1)}
                $disabled={modal.siblingIndex === 0}
                disabled={modal.siblingIndex === 0}
                aria-label={t('gallery.previousPainting')}
              >
                ←
              </NavBtn>
              <NavCounter>
                {(modal.siblingIndex + 1).toLocaleString(locale)} / {modal.siblings.length.toLocaleString(locale)}
              </NavCounter>
              <NavBtn
                onClick={() => navigate(1)}
                $disabled={modal.siblingIndex === modal.siblings.length - 1}
                disabled={modal.siblingIndex === modal.siblings.length - 1}
                aria-label={t('gallery.nextPainting')}
              >
                →
              </NavBtn>
            </LightboxNav>
          </LightboxInfo>
        </LightboxBackdrop>
      )}
    </Site>
  );
}
