import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StructureDetailView } from "@/components/structures/StructureDetailView";
import { fetchStructureBySlug } from "@/lib/structures/client";
import {
    formatDimensions,
    getStructureCoverImage,
} from "@/lib/structures/helpers";
import { SITE_URL } from "@/lib/site";

interface StructureDetailPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({
    params,
}: StructureDetailPageProps): Promise<Metadata> {
    const { slug } = await params;
    const { structure, status } = await fetchStructureBySlug(slug);

    if (!structure) {
        return {
            title:
                status === "not_found"
                    ? "Ubicación no encontrada | Zona Urbana Publicidad"
                    : "Catálogo temporalmente inaccesible | Zona Urbana Publicidad",
            robots: { index: false, follow: false },
        };
    }

    const cover = getStructureCoverImage(structure);
    const dims = formatDimensions(structure.dimensions);
    const canonical = `${SITE_URL}/estructuras/${structure.slug}`;
    const title = `${structure.name} (${structure.locality}) | Zona Urbana Publicidad`;
    const description =
        structure.description ||
        `${structure.format_label} en ${structure.locality}${dims ? ` (${dims})` : ""}. Consultá por esta ubicación y solicitá una propuesta comercial.`;

    return {
        title,
        description,
        alternates: { canonical },
        openGraph: {
            title,
            description,
            url: canonical,
            siteName: "Zona Urbana Publicidad",
            locale: "es_AR",
            type: "article",
            ...(cover
                ? {
                      images: [
                          {
                              url: cover.url,
                              alt: cover.alt || structure.name,
                          },
                      ],
                  }
                : {}),
        },
        twitter: {
            card: cover ? "summary_large_image" : "summary",
            title,
            description,
            ...(cover ? { images: [cover.url] } : {}),
        },
    };
}

export default async function StructureDetailPage({
    params,
}: StructureDetailPageProps) {
    const { slug } = await params;
    const result = await fetchStructureBySlug(slug);

    if (result.status === "not_found") {
        notFound();
    }
    if (result.status !== "ok" || !result.structure) {
        throw new Error(`No se pudo cargar la ficha del catálogo: ${result.status}`);
    }

    return (
        <div className="flex min-h-screen flex-col bg-brand-dark text-white selection:bg-brand-blue selection:text-white">
            <Navbar />
            <main className="flex-1">
                <Suspense
                    fallback={
                        <div className="max-w-[1440px] mx-auto px-4 md:px-8 pt-36 pb-16">
                            <div className="h-96 rounded-2xl bg-surface-raised animate-pulse" />
                        </div>
                    }
                >
                    <StructureDetailView
                        structure={result.structure}
                        related={result.related}
                    />
                </Suspense>
            </main>
            <Footer />
        </div>
    );
}
