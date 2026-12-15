import type { Locale } from '@/i18n/routing';

export type DesignText = Record<Locale, string>;

/** Add only approved facts; omitted/null sections render nothing. Text is plain, not HTML. */
export interface DesignCaseStudy {
  problem?: DesignText | null;
  role?: DesignText | null;
  approach?: DesignText | null;
  outcome?: DesignText | null;
}

export const designCaseStudySections = [
  { key: 'problem', label: { en: 'Problem', es: 'Problema' } },
  { key: 'role', label: { en: 'My role', es: 'Mi rol' } },
  { key: 'approach', label: { en: 'Approach', es: 'Enfoque' } },
  { key: 'outcome', label: { en: 'Outcome', es: 'Resultado' } },
] as const satisfies ReadonlyArray<{ key: keyof DesignCaseStudy; label: DesignText }>;
