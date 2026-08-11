import type { MetadataRoute } from "next";
import { empresa } from "@/data/empresa";

/* Rotas públicas do site, com a prioridade refletindo a intenção de
   quem chega: a home e os planos convertem, o institucional apoia,
   o legal existe por obrigação. /amostra fica de fora de propósito. */
const rotas = [
  { caminho: "", prioridade: 1.0, frequencia: "weekly" as const },
  { caminho: "/planos", prioridade: 0.9, frequencia: "weekly" as const },
  { caminho: "/demo", prioridade: 0.8, frequencia: "monthly" as const },
  { caminho: "/parceiros", prioridade: 0.6, frequencia: "monthly" as const },
  { caminho: "/sobre", prioridade: 0.5, frequencia: "monthly" as const },
  {
    caminho: "/politica-de-privacidade",
    prioridade: 0.2,
    frequencia: "yearly" as const,
  },
  { caminho: "/termos-de-uso", prioridade: 0.2, frequencia: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  /* congelado no build, que é exatamente quando o conteúdo muda */
  const atualizado = new Date();

  return rotas.map(({ caminho, prioridade, frequencia }) => ({
    url: `${empresa.site}${caminho}`,
    lastModified: atualizado,
    changeFrequency: frequencia,
    priority: prioridade,
  }));
}
