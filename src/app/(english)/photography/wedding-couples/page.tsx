'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { theme } from "@/styles/theme";
import PhotographyNav from "@/components/PhotographyNav";
import ProtectedImage from "@/components/ProtectedImage";
import WeddingInquiryForm from "@/components/WeddingInquiryForm";
import PhotographyTerms from '@/components/PhotographyTerms';
import ImageModal from "@/components/ImageModal";
import { useTranslation } from "@/i18n/TranslationContext";
import Link from '@/i18n/LocalizedLink';
import WeddingServices from '@/components/photography/WeddingServices';
import LocalizedStructuredData from '@/components/LocalizedStructuredData';
import { SITE_CONFIG } from '@/lib/seo';
import {
  weddingServiceSchema,
  weddingBreadcrumbSchema,
  spanishWeddingServiceSchema,
  spanishWeddingBreadcrumbSchema,
} from './metadata';

const PageContainer = styled.div`
  width: 100%;
  margin: 0 auto;
  overflow-x: hidden;
  position: relative;
  background: ${theme.colors.background.main};

  a:focus-visible, button:focus-visible, summary:focus-visible {
    outline: 3px solid #796B5F;
    outline-offset: 5px;
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
  }

  button[aria-haspopup="dialog"] {
    width: 100%;
    min-width: 0;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
  }

  button[aria-haspopup="dialog"]:focus-visible::after {
    content: '';
    position: absolute;
    inset: 6px;
    border: 3px solid white;
    outline: 3px solid #1A1A1A;
    z-index: 20;
    pointer-events: none;
  }

  * {
    box-sizing: border-box;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    overflow-x: hidden;
  }
`;

const IntroSection = styled.section`
  padding: clamp(2rem, 5vw, 5rem) clamp(1rem, 3vw, 2rem);
  text-align: center;
  max-width: 1200px;
  margin: 0 auto;

  p {
    font-size: clamp(1rem, 1.4vw, 1.2rem);
    line-height: 1.8;
    color: ${theme.colors.text.secondary};
    font-weight: 300;
    letter-spacing: 0.02em;
  }
`;

const Hero = styled.section`
  position: relative;
  height: 90vh;
  min-height: 500px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  padding: ${theme.spacing.md};
  background: ${theme.colors.background.dark};

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 1;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    height: 70vh;
    padding: ${theme.spacing.sm};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    height: 60vh;
    min-height: 400px;
  }
`;

const HeroImageContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  overflow: hidden;

  img {
    object-fit: cover;
    width: 100%;
    height: 100%;
    object-position: center 40% !important;
    transform: scale(1.05);
  }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  text-align: center;
  color: ${theme.colors.text.light};
  padding: ${theme.spacing['4xl']};
  max-width: 1000px;
  
  h1 {
    font-family: var(--font-cormorant), serif;
    font-size: clamp(2.25rem, 5vw, 4.25rem);
    font-weight: 400;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-wrap: balance;
    line-height: 1.15;
    max-width: 18ch;
    margin: 0 auto 1.5rem;
  }

  p {
    font-size: clamp(0.9rem, 1.4vw, 1.2rem);
    line-height: 1.8;
    color: rgba(255, 255, 255, 0.9);
    max-width: 600px;
    margin: 0 auto ${theme.spacing.xl} auto;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.xl};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.lg};
    
    h1 {
      font-size: clamp(1.75rem, 7.5vw, 2.75rem);
      letter-spacing: 0.04em;
    }
    
    h3 {
      font-size: 1.3rem;
      letter-spacing: 0.15em;
    }
      
    p {
      font-size: 0.9rem;
    }
  }
`;

const Section = styled.section<{ $dark?: boolean }>`
  padding: clamp(2rem, 5vw, 5rem) clamp(1rem, 3vw, 2rem);
  background-color: ${props =>
    props.$dark ? '#edede9' : theme.colors.background.main};
  width: 100%;
  box-sizing: border-box;

  h2 {
    font-size: clamp(1.4rem, 2.6vw, 2.2rem);
    font-weight: 600;
    margin-bottom: ${theme.spacing['sm']};
    text-align: center;
    color: #796B5F;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${theme.spacing.xl};
  margin: ${theme.spacing['2xl']} auto;
  padding: 0 ${theme.spacing.md};
  width: 100%;
  max-width: 1400px;
  box-sizing: border-box;
  
  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing.lg};
    padding: 0 ${theme.spacing.sm};
    margin: ${theme.spacing.xl} auto;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing.md};
  }
`;

const ServiceFeature = styled.div`
  padding: ${theme.spacing.xl};
  background-color: ${theme.colors.background.main};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.md};
  text-align: center;
  transition: ${theme.transitions.default};
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  min-height: 600px;

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.lg};
    min-height: auto;
  }

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${theme.shadows.lg};
  }

  h3 {
    color: #796B5F;
    margin-bottom: ${theme.spacing.lg};
    font-size: clamp(1.2rem, 2.2vw, 1.8rem);
    font-weight: 500;
    width: 100%;
  }

  p {
    margin-bottom: ${theme.spacing.lg};
  }

  ul {
    width: 100%;
    text-align: left;
    margin: ${theme.spacing.xl} 0;
    padding-left: ${theme.spacing.xl};
    list-style-type: none;

    li {
      margin-bottom: ${theme.spacing.md};
      position: relative;
      
      &:before {
        content: "✓";
        position: absolute;
        left: -${theme.spacing.xl};
        color: ${theme.colors.accent.success};
      }
    }
  }
`;

const PriceCard = styled.div`
  padding: ${theme.spacing.xl};
  background-color: ${theme.colors.background.main};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.md};
  text-align: center;
  transition: ${theme.transitions.default};
  height: 100%;

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${theme.shadows.lg};
  }

  h3 {
    color: #796B5F;
    margin-bottom: ${theme.spacing.lg};
    font-size: clamp(1.2rem, 2.2vw, 1.8rem);
    font-weight: 500;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: ${theme.spacing.lg} 0;
    text-align: left;

    li {
      padding: ${theme.spacing.xs} 0;
      padding-left: ${theme.spacing.md};
      position: relative;

      &::before {
        content: '✓';
        position: absolute;
        left: 0;
        color: ${theme.colors.accent.success};
      }
    }
  }

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.lg};
  }
`;

const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.xl};

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: repeat(6, 1fr);
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const GalleryItem = styled.div<{ $span?: number }>`
  grid-column: span ${props => props.$span || 4};
  aspect-ratio: 16/9;

  @media (max-width: ${theme.breakpoints.md}) {
    grid-column: span ${props => Math.min(props.$span || 4, 6)};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-column: span 3;
  }
`;

const HeroButton = styled.button`
  max-width: 300px;
  width: 100%;
  font-size: 1rem;
  padding: ${theme.spacing.lg} ${theme.spacing.xl};
  margin-top: ${theme.spacing.xl};
  background: transparent;
  border: 2px solid white;
  color: white;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;
  z-index: 1;

  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 0;
    height: 100%;
    background: white;
    z-index: -1;
    transition: width 0.4s ease;
  }

  &:hover {
    color: black;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);

    &:before {
      width: 100%;
    }
  }

  &:active {
    transform: translateY(0);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  }
  &:focus-visible { outline: 3px solid white; outline-offset: 5px; }

  @media (max-width: ${theme.breakpoints.md}) {
    max-width: 250px;
    padding: ${theme.spacing.md} ${theme.spacing.lg};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    max-width: 200px;
    font-size: 0.9rem;
  }
`;

const BookButton = styled.button`
  width: 100%;
  padding: ${theme.spacing.md} ${theme.spacing.xl};
  background: transparent;
  border: 2px solid ${theme.colors.primary.main};
  color: ${theme.colors.primary.main};
  font-size: 1rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  border-radius: ${theme.borderRadius.sm};

  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: ${theme.colors.primary.main};
    transform: translateX(-100%);
    transition: transform 0.3s ease;
    z-index: 0;
  }

  span {
    position: relative;
    z-index: 1;
    transition: color 0.3s ease;
    display: block;
  }

  &:hover {
    &:before {
      transform: translateX(0);
    }
    
    span {
      color: white;
    }
  }

  &:active {
    transform: scale(0.98);
  }

  @media (max-width: ${theme.breakpoints.md}) {
    font-size: 0.9rem;
    padding: ${theme.spacing.sm} ${theme.spacing.lg};
  }
`;

// Removed local ImageModal styled component - using imported ImageModal component instead

const SectionDivider = styled.div`
  width: 100%;
  margin: ${theme.spacing['3xl']} 0;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: ${theme.spacing.md};
  height: 400px;
  padding: 0 ${theme.spacing.md};

  @media (max-width: ${theme.breakpoints.md}) {
    height: 300px;
    margin: ${theme.spacing['2xl']} 0;
    gap: ${theme.spacing.sm};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    height: 400px;
    margin: ${theme.spacing.xl} 0;
    display: block;
  }
`;

const DividerImage = styled.div<{ $span?: number; $isMiddle?: boolean }>`
  display: block;
  grid-column: span ${props => props.$span || 4};
  position: relative;
  overflow: hidden;
  height: 100%;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    grid-column: span ${props => Math.min(props.$span || 4, 6)};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    display: ${props => (props.$isMiddle ? 'block' : 'none')};
    height: 400px;
  }
`;

const FAQSection = styled.section`
  padding: ${theme.spacing['4xl']} ${theme.spacing.xl};
  width: 100%;
  overflow: hidden;
  background: ${theme.colors.background.light};
  
  h2 {
    font-size: clamp(1.4rem, 2.6vw, 2.2rem);
    font-weight: 600;
    margin-bottom: ${theme.spacing['2xl']};
    text-align: center;
    color: #796B5F;
  }
  
  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing['2xl']} ${theme.spacing.lg};
  }
`;

const FAQGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: ${theme.spacing.xl};
  margin-top: ${theme.spacing['2xl']};
  padding: 0 ${theme.spacing.md};
  width: 100%;
  
  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing.lg};
    padding: 0 ${theme.spacing.sm};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing.md};
  }
`;

const FAQItem = styled.div`
  h3 {
    color: #796B5F;
    margin-bottom: ${theme.spacing.md};
    font-size: clamp(1.1rem, 2vw, ${theme.typography.fontSize.xl});
  }

  p {
    line-height: 1.6;
    color: ${theme.colors.text.secondary};
    font-size: clamp(0.9rem, 1.5vw, 1rem);
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    h3 {
      font-size: 1.1rem;
    }
    
    p {
      font-size: 0.9rem;
    }
  }
`;

const Footer = styled.footer`
  background: ${theme.colors.background.dark};
  color: ${theme.colors.text.light};
  padding: ${theme.spacing['4xl']} ${theme.spacing.xl};
  width: 100%;

  .footer-content {
    max-width: 1400px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: ${theme.spacing['2xl']};
    padding: 0 ${theme.spacing.xl};
  }

  .footer-section {
    h3 {
      color: white;
      font-size: clamp(1.1rem, 2vw, ${theme.typography.fontSize.xl});
      margin-bottom: ${theme.spacing.xl};
      font-weight: 500;
    }

    p, a {
      color: rgba(255, 255, 255, 0.8);
      line-height: 1.8;
      margin-bottom: ${theme.spacing.md};
      font-size: clamp(0.9rem, 1.5vw, 1rem);
    }

    a {
      text-decoration: none;
      display: block;
      transition: ${theme.transitions.default};
      
      &:hover {
        color: white;
        transform: translateX(5px);
      }
    }

    ul {
      list-style: none;
      padding: 0;
      margin: 0;

      li {
        margin-bottom: ${theme.spacing.md};
      }
    }
  }

  .copyright {
    text-align: center;
    margin-top: ${theme.spacing['3xl']};
    padding-top: ${theme.spacing.xl};
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.6);
    font-size: clamp(0.8rem, 1.2vw, 0.9rem);
  }

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing['2xl']} ${theme.spacing.lg};

    .footer-content {
      gap: ${theme.spacing.xl};
      padding: 0;
    }
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.xl} ${theme.spacing.md};

    .footer-content {
      gap: ${theme.spacing.lg};
    }

    .footer-section {
      h3 {
        margin-bottom: ${theme.spacing.lg};
      }
    }

    .copyright {
      margin-top: ${theme.spacing['2xl']};
      padding-top: ${theme.spacing.lg};
    }
  }
`;

const ValueProposition = styled.div`
  text-align: center;
  margin: ${theme.spacing.xl} 0;
  
  h4 {
    color: ${theme.colors.primary.main};
    font-size: ${theme.typography.fontSize.xl};
    margin-bottom: ${theme.spacing.md};
  }
  
  p {
    color: ${theme.colors.text.secondary};
    max-width: 800px;
    margin: 0 auto;
  }
`;

const ScrollContainer = styled.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  padding: ${theme.spacing.xl} ${theme.spacing.md};
  margin: 0 -${theme.spacing.md};

  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera */
  }

  /* Add some space at the end for better UX */
  &::after {
    content: '';
    padding-right: ${theme.spacing.xl};
  }
`;

const SEOFooter = styled.div`
  background: ${theme.colors.background.dark};
  padding: ${theme.spacing.lg} 0;
  border-top: 1px solid rgba(255, 255, 255, 0.05);

  .seo-content {
    max-width: 800px;
    margin: 0 auto;
    text-align: center;
    color: rgba(255, 255, 255, 0.75);
    font-size: clamp(0.75rem, 1.2vw, 0.8rem);
    line-height: 1.6;
    padding: 0 ${theme.spacing.xl};

    h2 {
      font-size: clamp(0.75rem, 1.2vw, 0.8rem);
      font-weight: normal;
      margin-bottom: ${theme.spacing.md};
      color: rgba(255, 255, 255, 0.75);
      text-transform: none;
    }

    p {
      margin-bottom: ${theme.spacing.sm};
    }
  }

  @media (max-width: ${theme.breakpoints.md}) {
    .seo-content {
      padding: 0 ${theme.spacing.lg};
    }
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    .seo-content {
      padding: 0 ${theme.spacing.md};
    }
  }
`;

const TestimonialSection = styled.section`
  padding: ${theme.spacing['4xl']} ${theme.spacing['2xl']};
  background: ${theme.colors.background.light};
  
  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing['2xl']} ${theme.spacing.lg};
  }
`;

const TestimonialContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.spacing['2xl']};
  align-items: center;

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing.xl};
  }
`;

const TestimonialContent = styled.div`
  padding: ${theme.spacing.xl};

  .stars {
    color: #FFD700;
    font-size: 1.5rem;
    margin-bottom: ${theme.spacing.lg};
  }

  .quote {
    font-size: clamp(1.2rem, 2vw, 1.6rem);
    line-height: 1.6;
    color: ${theme.colors.text.primary};
    font-weight: 300;
    margin-bottom: ${theme.spacing.xl};
    font-style: italic;
  }

  .author {
    font-size: clamp(0.9rem, 1.5vw, 1rem);
    color: ${theme.colors.text.secondary};
    font-weight: 500;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.lg} 0;
    text-align: center;
  }
`;

const TestimonialImage = styled.div`
  position: relative;
  height: 600px;
  overflow: hidden;
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.lg};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    height: 400px;
  }
`;

const ProcessSection = styled.section`
  padding: ${theme.spacing['4xl']} ${theme.spacing['2xl']};
  background: ${theme.colors.background.main};

  h2 {
    text-align: center;
    color: #796B5F;
    font-size: clamp(1.4rem, 2.6vw, 2.2rem);
    font-weight: 600;
    margin-bottom: ${theme.spacing['3xl']};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing['2xl']} ${theme.spacing.lg};
  }
`;

const ProcessContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 40px;
    left: 0;
    right: 0;
    height: 2px;
    background: #B4A7A7;
    z-index: 0;

    @media (max-width: ${theme.breakpoints.md}) {
      left: 40px;
      top: 0;
      bottom: 0;
      width: 2px;
      height: auto;
    }
  }
`;

const ProcessSteps = styled.ol`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: ${theme.spacing.xl};
  position: relative;
  z-index: 1;
  list-style: none;
  padding: 0;
  margin: 0;

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing['2xl']};
  }
`;

const ProcessStep = styled.li`
  text-align: center;
  position: relative;
  min-width: 0;

  @media (max-width: ${theme.breakpoints.md}) {
    display: grid;
    grid-template-columns: 80px minmax(0, 1fr);
    gap: ${theme.spacing.xl};
    text-align: left;
  }
`;

const StepNumber = styled.div`
  width: 80px;
  height: 80px;
  background: #796B5F;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin: 0 auto ${theme.spacing.lg};
  position: relative;
  z-index: 2;

  @media (max-width: ${theme.breakpoints.md}) {
    margin: 0;
  }
`;

const StepContent = styled.div`
  h3 {
    color: #796B5F;
    font-size: clamp(1.1rem, 1.8vw, 1.3rem);
    margin-bottom: ${theme.spacing.md};
    font-weight: 500;
  }

  p {
    color: ${theme.colors.text.secondary};
    font-size: clamp(0.9rem, 1.4vw, 1rem);
    line-height: 1.6;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    h3 {
      margin-bottom: ${theme.spacing.sm};
    }
  }
`;

const GalleryLink = styled.div`
  text-align: center;
  padding: ${theme.spacing['4xl']} ${theme.spacing['2xl']};
  background: ${theme.colors.background.light};

  h2 {
    font-size: clamp(1.4rem, 2.6vw, 2.2rem);
    color: #796B5F;
    margin-bottom: ${theme.spacing.xl};
    font-weight: 600;
  }

  p {
    font-size: clamp(1rem, 1.8vw, 1.4rem);
    color: ${theme.colors.text.secondary};
    margin-bottom: ${theme.spacing['2xl']};
    max-width: 800px;
    margin-left: auto;
    margin-right: auto;
  }

  a {
    display: inline-block;
    padding: ${theme.spacing.lg} ${theme.spacing['2xl']};
    background: transparent;
    border: 2px solid ${theme.colors.primary.main};
    color: ${theme.colors.primary.main};
    font-size: 1rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    text-decoration: none;
    font-weight: 500;
    transition: all 0.3s ease;
    
    &:hover {
      background: ${theme.colors.primary.main};
      color: white;
      transform: translateY(-2px);
    }
    
    &:active {
      transform: translateY(0);
    }
  }
`;

const InquirySection = styled.section`
  padding: ${theme.spacing['4xl']} ${theme.spacing['2xl']};
  background: ${theme.colors.background.light};
  scroll-margin-top: 5rem;

  h2 {
    text-align: center;
    color: #796B5F;
    font-size: clamp(1.4rem, 2.6vw, 2.2rem);
    font-weight: 600;
    margin-bottom: ${theme.spacing.lg};
  }

  p {
    text-align: center;
    font-size: clamp(1rem, 1.8vw, 1.4rem);
    color: ${theme.colors.text.secondary};
    max-width: 800px;
    margin: 0 auto ${theme.spacing['2xl']};
    line-height: 1.6;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing['2xl']} ${theme.spacing.lg};
  }
`;

const InquiryFormContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  background: #FDFBF9;
  border-radius: 24px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  position: relative;
`;

const SubmitButtonWrapper = styled.div<{ $embedded?: boolean }>`
  ${props => props.$embedded ? `
    padding: ${theme.spacing.lg} 0;
    background: transparent;
    z-index: 10;
  ` : ''}
`;

export default function WeddingCouplesPage() {
  const { t } = useTranslation();
  const copy = (key: string) => t(`photographyContent.wedding.${key}`);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string>();
  const [selectedImage, setSelectedImage] = useState<string>();

  const handleBookClick = (packageName: string) => {
    setSelectedPackage(packageName);
    setIsModalOpen(true);
  };

  const handleImageClick = (imageSrc: string) => {
    setSelectedImage(imageSrc);
  };

  const w = 'photography.wedding';

  const services = [
    {
      title: t(`${w}.services.elopements.title`),
      price: '$500',
      description: t(`${w}.services.elopements.description`),
      features: [
        t(`${w}.services.elopements.f1`),
        t(`${w}.services.elopements.f2`),
        t(`${w}.services.elopements.f3`),
        t(`${w}.services.elopements.f4`),
        t(`${w}.services.elopements.f5`),
      ],
      action: t(`${w}.services.inquireNow`),
      package: 'Elopement'
    },
    {
      title: t(`${w}.services.engagement.title`),
      price: '$350',
      description: t(`${w}.services.engagement.description`),
      features: [
        t(`${w}.services.engagement.f1`),
        t(`${w}.services.engagement.f2`),
        t(`${w}.services.engagement.f3`),
        t(`${w}.services.engagement.f4`),
        t(`${w}.services.engagement.f5`),
      ],
      action: t(`${w}.services.inquireNow`),
      package: 'Engagement'
    },
    {
      title: t(`${w}.services.couples.title`),
      price: '$250',
      description: t(`${w}.services.couples.description`),
      features: [
        t(`${w}.services.couples.f1`),
        t(`${w}.services.couples.f2`),
        t(`${w}.services.couples.f3`),
        t(`${w}.services.couples.f4`),
        t(`${w}.services.couples.f5`),
      ],
      action: t(`${w}.services.inquireNow`),
      package: 'Couples'
    },
    {
      title: t(`${w}.services.photobooks.title`),
      price: '$250',
      description: t(`${w}.services.photobooks.description`),
      features: [
        t(`${w}.services.photobooks.f1`),
        t(`${w}.services.photobooks.f2`),
        t(`${w}.services.photobooks.f3`),
        t(`${w}.services.photobooks.f4`),
      ],
      action: t(`${w}.services.inquireNow`),
      package: 'Photobooks'
    }
  ];

  const processSteps = [
    { title: t(`${w}.process.s1t`), desc: t(`${w}.process.s1d`) },
    { title: t(`${w}.process.s2t`), desc: t(`${w}.process.s2d`) },
    { title: t(`${w}.process.s3t`), desc: t(`${w}.process.s3d`) },
    { title: t(`${w}.process.s4t`), desc: t(`${w}.process.s4d`) },
    { title: t(`${w}.process.s5t`), desc: t(`${w}.process.s5d`) },
  ];

  return (
    <PageContainer>
      <LocalizedStructuredData
        en={[weddingServiceSchema, weddingBreadcrumbSchema]}
        es={[spanishWeddingServiceSchema, spanishWeddingBreadcrumbSchema]}
      />
      <PhotographyNav appearance="overlay" />
      <Hero>
        <HeroImageContainer>
          <ProtectedImage
            src="/images/wedding/A7T09955-2.webp"
            alt={copy('heroAlt')}
            height="100%"
            priority
            quality={75}
          />
        </HeroImageContainer>
        <HeroContent>
          <h1>{t(`${w}.hero.title`)}</h1>
          <p>{t(`${w}.hero.subtitle`)}</p>
          <HeroButton onClick={() => handleBookClick('Wedding Photography')}>{t(`${w}.hero.cta`)}</HeroButton>
        </HeroContent>
      </Hero>

      <IntroSection>
        <p>
          {t(`${w}.intro1`)}<br/><br/>
          {t(`${w}.intro2`)}
          <br/>
          <br/>
          - Camila Londono
        </p>
      </IntroSection>

      <SectionDivider data-wedding-intro-photos>
        <DividerImage $span={4}>
          <ProtectedImage src="/images/wedding/A7T00021.webp" alt={copy('couple')} height="100%" quality={75} />
        </DividerImage>
        <DividerImage $span={3} $isMiddle>
          <ProtectedImage src="/images/wedding/A7T01233Crop.webp" alt={copy('rings')} height="100%" quality={75} />
        </DividerImage>
        <DividerImage $span={5}>
          <ProtectedImage src="/images/wedding/A7T09955.webp" alt={copy('kiss')} height="100%" quality={75} />
        </DividerImage>
      </SectionDivider>

      <WeddingServices services={services} onInquire={handleBookClick} />

      <SectionDivider>
        <DividerImage as="button" type="button" aria-haspopup="dialog" $span={3} $isMiddle onClick={() => handleImageClick('/images/wedding/A7T09634.webp')}>
          <ProtectedImage
            src="/images/wedding/A7T09634.webp"
            alt={copy('brideRing')}
            height="110%"
            quality={75}
          />
        </DividerImage>
        <DividerImage as="button" type="button" aria-haspopup="dialog" $span={6} onClick={() => handleImageClick('/images/wedding/A7T09834.webp')}>
          <ProtectedImage
            src="/images/wedding/A7T09834.webp"
            alt={copy('flowers')}
            height="100%"
            quality={75}
          />
        </DividerImage>
        <DividerImage as="button" type="button" aria-haspopup="dialog" $span={3} onClick={() => handleImageClick('/images/wedding/A7T09612.webp')}>
          <ProtectedImage
            src="/images/wedding/A7T09612.webp"
            alt={copy('bride')}
            height="110%"
            quality={75}
          />
        </DividerImage>
      </SectionDivider>

      <ProcessSection aria-labelledby="wedding-process-heading" data-wedding-process>
        <h2 id="wedding-process-heading">{t(`${w}.process.heading`)}</h2>
        <ProcessContainer>
          <ProcessSteps>
            {processSteps.map((step, i) => (
              <ProcessStep key={i}>
                <StepNumber aria-hidden="true">{i + 1}</StepNumber>
                <StepContent>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </StepContent>
              </ProcessStep>
            ))}
          </ProcessSteps>
        </ProcessContainer>
      </ProcessSection>

      <SectionDivider>
        <DividerImage $span={4}>
          <ProtectedImage
            src="/images/wedding/A7T01425.webp"
            alt={copy('signing')}
            height="100%"
            quality={75}
          />
        </DividerImage>
        <DividerImage $span={3} $isMiddle>
          <ProtectedImage
            src="/images/wedding/A7T01396.webp"
            alt={copy('couple')}
            height="100%"
            quality={75}
          />
        </DividerImage>
        <DividerImage $span={5}>
          <ProtectedImage
            src="/images/wedding/A7T01413-2.webp"
            alt={copy('friend')}
            height="100%"
            quality={75}
          />
        </DividerImage>
      </SectionDivider>

      <GalleryLink data-wedding-gallery>
        <h2>{t(`${w}.gallerySection.heading`)}</h2>
        <p>{t(`${w}.gallerySection.description`)}</p>
        <Link href="/photography/wedding-couples/gallery/">{t(`${w}.gallerySection.cta`)}</Link>
      </GalleryLink>

      <SectionDivider>
        <DividerImage $span={4}>
          <ProtectedImage
            src="/images/wedding/A7T00849.webp"
            alt={copy('couple')}
            height="100%"
            quality={75}
          />
        </DividerImage>
        <DividerImage $span={3} $isMiddle>
          <ProtectedImage
            src="/images/wedding/A7T00765.webp"
            alt={copy('signing')}
            height="100%"
            quality={75}
          />
        </DividerImage>
        <DividerImage $span={5}>
          <ProtectedImage
            src="/images/wedding/A7T00438.webp"
            alt={copy('friend')}
            height="100%"
            quality={75}
          />
        </DividerImage>
      </SectionDivider>

      <TestimonialSection data-wedding-testimonial>
        <TestimonialContainer>
          <TestimonialContent>
            <div className="stars">★★★★★</div>
            <div className="quote">
              &ldquo;{t(`${w}.testimonial.quote`)}&rdquo;
            </div>
            <div className="author">
              — {t(`${w}.testimonial.author`)}
            </div>
          </TestimonialContent>
          <TestimonialImage>
            <ProtectedImage
              src="/images/wedding/A7T09940.webp"
              alt={copy('testimonialAlt')}
              height="100%"
              quality={75}
            />
          </TestimonialImage>
        </TestimonialContainer>
      </TestimonialSection>

      <InquirySection id="wedding-inquiry" aria-label={t(`${w}.form.heading`)}>
        <PhotographyTerms service="wedding" />
        <InquiryFormContainer>
          <WeddingInquiryForm
            isOpen={true}
            onClose={() => {}}
            selectedPackage={undefined}
            embedded={true}
          />
        </InquiryFormContainer>
      </InquirySection>

      <Footer>
        <div className="footer-content">
          <div className="footer-section">
            <h3>{t(`${w}.footer.contact`)}</h3>
            <p>{t(`${w}.footer.contactTagline`)}</p>
            <ul>
              <li><a href="mailto:bycamilalonart@gmail.com">bycamilalonart@gmail.com</a></li>
              <li><a href="tel:+1 672-338-9307">+1 (672) 338-9307</a></li>
              <li>{copy('based')}</li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>{t(`${w}.footer.followAlong`)}</h3>
            <ul>
              <li><a href={SITE_CONFIG.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            </ul>
          </div>
        </div>

        <div className="copyright">
          <p>© {new Date().getFullYear()} Camilalonart. {t(`${w}.footer.copyright`)}</p>
          <p>{t(`${w}.footer.copyrightNotice`)}</p>
        </div>
      </Footer>

      <SEOFooter>
        <div className="seo-content">
          <h2>{copy('seoTitle')}</h2>
          <p>
            {copy('seoIntro')}
          </p>
          <p>
            {copy('seoLocations')}
          </p>
        </div>
      </SEOFooter>

      {selectedImage && (
        <ImageModal
          isOpen={!!selectedImage}
          onClose={() => setSelectedImage(undefined)}
          src={selectedImage}
          alt={copy('moment')}
        />
      )}

      {isModalOpen && (
        <WeddingInquiryForm
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          selectedPackage={selectedPackage}
          embedded={false}
        />
      )}
    </PageContainer>
  );
} 