import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Os ensaios vivem em Markdown, não em páginas .astro.
 * O frontmatter é a única fonte de verdade dos metadados: a home, o índice,
 * o RSS e a própria página do ensaio leem daqui, então nada sai do lugar.
 */
const essays = defineCollection({
  loader: glob({ base: "./src/content/essays", pattern: "**/*.md" }),
  schema: z.object({
    /** Título do ensaio. */
    title: z.string(),
    /** Linha de apoio, exibida sob o título e no índice. */
    dek: z.string(),
    /** Resumo curto para SEO, redes e feed. */
    description: z.string(),
    /** Editoria: "Inteligência artificial", "Cultura digital"... */
    section: z.string(),
    /** Número da edição, usado na numeração do índice. */
    edition: z.number().int().positive(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    /** Frase de fechamento — a pergunta que o ensaio deixa em aberto. */
    closing: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { essays };
