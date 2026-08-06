import { SITE } from "../consts";

const longDate = new Intl.DateTimeFormat(SITE.locale, {
  day: "2-digit",
  month: "long",
  year: "numeric",
  // As datas do frontmatter são meia-noite UTC; sem isto o fuso local
  // faria "03/06" virar "02/06".
  timeZone: "UTC",
});

const shortDate = new Intl.DateTimeFormat(SITE.locale, {
  day: "2-digit",
  month: "short",
  year: "numeric",
  // As datas do frontmatter são meia-noite UTC; sem isto o fuso local
  // faria "03/06" virar "02/06".
  timeZone: "UTC",
});

/** "26 de maio de 2026" */
export const formatDate = (date: Date) => longDate.format(date);

/** "26 de mai. de 2026" — para listas e metadados apertados. */
export const formatDateShort = (date: Date) => shortDate.format(date);

/** Atributo datetime do <time>. */
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

/**
 * Tempo de leitura estimado a partir do Markdown bruto.
 * 180 palavras por minuto: leitura atenta de texto corrido em português.
 */
export function readingTime(markdown: string): string {
  const words = markdown
    .replace(/```[\s\S]*?```/g, "") // blocos de código não são lidos palavra a palavra
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*_>[\]()`~-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;

  return `${Math.max(1, Math.round(words / 180))} min de leitura`;
}
