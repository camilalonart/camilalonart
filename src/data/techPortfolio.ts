import type { Locale } from '@/i18n/routing';

type LocalizedText = Record<Locale, string>;

export interface EngineeringExperience {
  id: string;
  organization: string;
  role: LocalizedText;
  period: LocalizedText;
  summary: LocalizedText;
}

export interface TechCourse {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  format: LocalizedText;
  href: string;
}

// Add only approved public content. Empty records render intentional pending states.
export const techPortfolio: {
  name: string;
  resumePaths: Partial<Record<Locale, string>>;
  experiences: EngineeringExperience[];
  courses: TechCourse[];
} = {
  name: 'Camila Londoño',
  resumePaths: {},
  experiences: [],
  courses: [],
};
