'use client';

import styled from 'styled-components';
import LocalizedLink from '@/i18n/LocalizedLink';

export const TechSurface = styled.div`
  --tech-bg: #10151e;
  --tech-panel: #181f2a;
  --tech-ink: #f2efe8;
  --tech-muted: #b4bdcc;
  --tech-line: #394353;
  --tech-accent: #bab8fb;
  --tech-green: #cbd9b3;
  min-height: 100vh;
  background: var(--tech-bg);
  color: var(--tech-ink);
  font-family: var(--font-montserrat), sans-serif;
  font-weight: 400;
  letter-spacing: 0;

  h1, h2, h3 {
    font-family: var(--font-montserrat), sans-serif;
    text-transform: none;
    font-weight: 500;
    letter-spacing: -0.045em;
    margin: 0;
  }
  p { margin: 0; font-weight: 400; }
  a { color: inherit; }
  a:hover { color: var(--tech-accent); }
  a:focus-visible, button:focus-visible {
    outline: 2px solid var(--tech-accent);
    outline-offset: 5px;
    box-shadow: none;
  }
`;

export const Container = styled.div`
  width: min(1200px, calc(100% - 6rem));
  margin-inline: auto;
  @media (max-width: 760px) { width: calc(100% - 2.5rem); }
`;

export const Eyebrow = styled.p`
  color: var(--tech-accent);
  font: 0.75rem/1.6 Consolas, monospace;
  letter-spacing: 0.13em;
  text-transform: uppercase;
`;

export const Hero = styled.section`
  padding-block: clamp(3.5rem, 8vw, 7rem);
  h1 {
    font-size: clamp(2.5rem, 6vw, 5.3rem);
    line-height: 1.08;
    max-width: 19ch;
    margin-top: 1.3rem;
  }
  h1 span { display: block; color: var(--tech-accent); }
`;

export const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 0.8fr);
  align-items: center;
  gap: clamp(2rem, 6vw, 5rem);
  @media (max-width: 900px) { grid-template-columns: minmax(0, 1fr); }
`;

export const Intro = styled.p`
  max-width: 58ch;
  color: var(--tech-muted);
  font-size: clamp(1rem, 1.7vw, 1.125rem);
  && { margin-top: 1.8rem; }
`;

export const Section = styled.section`
  padding-block: clamp(2.5rem, 5vw, 4.5rem);
  border-top: 1px solid var(--tech-line);
  h2 { font-size: clamp(1.7rem, 3.2vw, 2.5rem); line-height: 1.25; }
`;

export const SectionIntro = styled.p`
  color: var(--tech-muted);
  max-width: 62ch;
  && { margin-top: 0.8rem; }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
  margin-top: 2rem;
  @media (max-width: 760px) { grid-template-columns: minmax(0, 1fr); }
`;

export const Destination = styled(LocalizedLink)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
  padding: clamp(1.5rem, 3.5vw, 2.6rem);
  border: 1px solid var(--tech-line);
  border-radius: 1.25rem;
  background: var(--tech-panel);
  transition: border-color 180ms ease, transform 180ms ease;
  > * { max-width: 100%; }
  h3 { font-size: clamp(1.7rem, 3vw, 2.4rem); line-height: 1.2; }
  p { color: var(--tech-muted); max-width: 40ch; }
  &:hover { border-color: var(--tech-accent); transform: translateY(-3px); }
  .number { font: 0.8rem Consolas, monospace; color: var(--tech-accent); }
  .action { margin-top: auto; padding-top: 1rem; color: var(--tech-green); font-size: 0.9rem; }
`;

export const Panel = styled.div`
  background: var(--tech-panel);
  border: 1px solid var(--tech-line);
  border-radius: 1.25rem;
  padding: clamp(1.5rem, 3.5vw, 2.75rem);
  h2, h3 { font-size: clamp(1.5rem, 2.5vw, 2rem); line-height: 1.3; }
  p:not(:first-child) { margin-top: 1rem; }
`;

export const Split = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 0.8fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: start;
  @media (max-width: 800px) { grid-template-columns: minmax(0, 1fr); }
`;

export const TextLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 44px;
  margin-top: 1.25rem;
  text-decoration: underline;
  text-underline-offset: 5px;
  font-size: 0.9rem;
  && { color: var(--tech-green); }
`;

export const Badge = styled.span`
  display: inline-block;
  padding: 0.55rem 0.85rem;
  border: 1px solid var(--tech-line);
  border-radius: 999px;
  color: var(--tech-green);
  font: 0.75rem/1.6 Consolas, monospace;
`;

export const NextLink = styled(LocalizedLink)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding-block: 2rem;
  border-top: 1px solid var(--tech-line);
  .label { display: block; color: var(--tech-muted); font-size: 0.8rem; margin-bottom: 0.5rem; }
  strong { font-size: clamp(1.1rem, 2.3vw, 1.5rem); font-weight: 500; }
  .arrow { color: var(--tech-accent); font-size: 2rem; }
`;

export const Note = styled.div`
  margin-top: 2rem;
  padding-left: 1.25rem;
  border-left: 2px solid var(--tech-accent);
  strong { display: block; font-weight: 500; margin-bottom: 0.65rem; }
  p { color: var(--tech-muted); max-width: 55ch; }
`;

export const Diagram = styled.div`
  padding: clamp(1rem, 3vw, 2rem);
  aspect-ratio: 1;
  border: 1px solid var(--tech-line);
  border-radius: 50% 50% 1.25rem 1.25rem;
  background: radial-gradient(ellipse at 50% 30%, #2d3051, var(--tech-panel) 65%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1.25rem;
  text-align: center;
  .node {
    padding: 0.8rem 0.5rem;
    border: 1px solid var(--tech-line);
    background: var(--tech-bg);
    border-radius: 999px;
    font-size: 0.9rem;
  }
  .node:nth-child(2) { margin-inline: 5%; color: var(--tech-accent); }
  .node:nth-child(3) { margin-inline: 10%; color: var(--tech-green); }
  .caption { color: var(--tech-muted); font: 0.7rem/1.6 Consolas, monospace; }
  @media (max-width: 900px) { width: min(100%, 360px); justify-self: center; }
`;

export const DocumentArt = styled.div`
  width: 110px;
  height: 140px;
  border: 1px solid var(--tech-accent);
  border-radius: 8px 26px 8px 8px;
  padding: 22px 18px;
  margin-bottom: 2rem;
  transform: rotate(-5deg);
  span { display: block; height: 2px; margin-bottom: 13px; background: var(--tech-line); }
  span:first-child { width: 45%; height: 8px; background: var(--tech-accent); margin-bottom: 22px; }
  span:last-child { width: 65%; }
`;

export const Timeline = styled.ol`
  list-style: none;
  border-left: 1px solid var(--tech-line);
  padding-left: 1.5rem;
  margin-top: 2rem;
  li { padding-bottom: 2rem; }
  h3 { font-size: 1.25rem; margin-block: 0.6rem; }
  .period { color: var(--tech-accent); font: 0.8rem/1.6 Consolas, monospace; }
  .organization { color: var(--tech-green); }
`;
