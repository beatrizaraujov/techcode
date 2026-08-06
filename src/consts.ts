/** Identidade do site em um lugar só. */
export const SITE = {
  title: "Tech/Code",
  tagline: "Ensaios sobre software, atenção e cultura digital",
  description:
    "Uma revista pessoal sobre o que a tecnologia faz com a gente: software, inteligência artificial, atenção e o valor do caminho longo.",
  locale: "pt-BR",
  author: {
    name: "Maria Beatriz",
    role: "Front-end · Design systems · Cultura digital",
  },
} as const;

export const NAV = [
  { label: "Ensaios", href: "/ensaios" },
  { label: "Sobre", href: "/sobre" },
] as const;
