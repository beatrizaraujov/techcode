import { getCollection, type CollectionEntry } from "astro:content";

export type Essay = CollectionEntry<"essays">;

/**
 * Ensaios publicados, do mais recente para o mais antigo.
 * Rascunhos aparecem em desenvolvimento e somem no build de produção.
 */
export async function getEssays(): Promise<Essay[]> {
  const essays = await getCollection("essays", ({ data }) =>
    import.meta.env.PROD ? !data.draft : true,
  );

  return essays.sort(
    (a, b) =>
      b.data.publishedAt.getTime() - a.data.publishedAt.getTime() ||
      b.data.edition - a.data.edition,
  );
}
