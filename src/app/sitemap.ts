import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { FEATURED_PROJECTS } from "@/lib/media-showcase";

export default function sitemap(): MetadataRoute.Sitemap {
    const projectRoutes: MetadataRoute.Sitemap = FEATURED_PROJECTS.map(
        (project) => ({
            url: `${SITE_URL}/asi-trabajamos/${project.id}`,
            changeFrequency: "weekly",
            priority: 0.8,
        })
    );

    return [
        { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
        { url: `${SITE_URL}/formatos`, changeFrequency: "weekly", priority: 0.9 },
        { url: `${SITE_URL}/asi-trabajamos`, changeFrequency: "weekly", priority: 0.9 },
        ...projectRoutes,
        { url: `${SITE_URL}/nuestro-equipo`, changeFrequency: "monthly", priority: 0.8 },
    ];
}
