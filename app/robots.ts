import type { MetadataRoute } from "next";
import { empresa } from "@/data/empresa";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      /* /api não tem nada indexável e /amostra é página de trabalho
         interno — fora do índice mesmo em ambiente onde ela responda */
      disallow: ["/api/", "/amostra"],
    },
    sitemap: `${empresa.site}/sitemap.xml`,
    host: empresa.site,
  };
}
