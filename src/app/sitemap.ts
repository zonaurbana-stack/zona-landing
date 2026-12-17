import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { fetchPublicStructureSlugs } from "@/lib/structures/client";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const structureSlugs = await fetchPublicStructureSlugs();

    const baseEntries: MetadataRoute.Sitemap = [
        {
            url: SITE_URL,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 1,
        },
        {
            url: `${SITE_URL}/estructuras`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.9,
        },
    ];

    const structureEntries: MetadataRoute.Sitemap = structureSlugs.map(
        ({ slug, updated_at }) => ({
            url: `${SITE_URL}/estructuras/${slug}`,
            lastModified: updated_at ? new Date(updated_at) : new Date(),
            changeFrequency: "weekly",
            priority: 0.8,
        })
    );

    return [...baseEntries, ...structureEntries];
}
