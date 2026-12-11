import type { MetadataRoute } from "next";
import { proyectos } from "@/data/proyectos";

export const dynamic = "force-static";

const urlSitio = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${urlSitio}/`, changeFrequency: "monthly", priority: 1 },
    ...proyectos.map((p) => ({
      url: `${urlSitio}/proyectos/${p.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
