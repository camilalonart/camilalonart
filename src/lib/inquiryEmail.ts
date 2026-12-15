type Translate = (key: string) => string;

export function formatInquiryDate(value: string, locale: string, includeTime = false): string {
  const date = new Date(includeTime ? `${value}Z` : `${value}T12:00:00Z`);
  // This is display formatting, not validation. Keep incomplete/out-of-range input intact.
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'long',
    ...(includeTime ? { timeStyle: 'short' as const } : {}),
    timeZone: 'UTC',
  }).format(date);
}

export function createInquiryMailto(
  t: Translate,
  subjectKey: string,
  data: Record<string, string>,
  valueLabels: Record<string, Record<string, string>> = {},
) {
  const body = Object.entries(data).map(([field, value]) => {
    const label = t(`sharedContent.fields.${field}`);
    return `${label}: ${valueLabels[field]?.[value] ?? value}`;
  }).join('\n');
  return `mailto:bycamilalonart@gmail.com?subject=${encodeURIComponent(t(subjectKey))}&body=${encodeURIComponent(body)}`;
}
