import { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StructuresHero } from "@/components/structures/StructuresHero";
import { StructuresCatalogClient } from "@/components/structures/StructuresCatalogClient";
import { fetchStructuresCatalog } from "@/lib/structures/client";
import {
    DEFAULT_PAGE_SIZE,
    MAP_PAGE_SIZE,
    parseCatalogSearchParams,
} from "@/lib/structures/filters";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
    title: "Estructuras Publicitarias | Zona Urbana Publicidad",
    description:
        "Explorá el catálogo de espacios publicitarios en vía pública de Zona Urbana: refugios, carteleras, pantallas LED, columnas, terrazas, medianeras y monopostes.",
    alternates: {
        canonical: `${SITE_URL}/estructuras`,
    },
    openGraph: {
        title: "Estructuras Publicitarias | Zona Urbana Publicidad",
        description:
            "Descubrí ubicaciones estratégicas en vía pública y solicitá una propuesta comercial personalizada.",
        url: `${SITE_URL}/estructuras`,
        siteName: "Zona Urbana Publicidad",
        locale: "es_AR",
        type: "website",
    },
};

interface EstructurasPageProps {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function EstructurasPage({
    searchParams,
}: EstructurasPageProps) {
    const resolvedSearchParams = await searchParams;
    const initialFilters = parseCatalogSearchParams(resolvedSearchParams);
    const pageSize =
        initialFilters.view === "map" ? MAP_PAGE_SIZE : DEFAULT_PAGE_SIZE;

    const catalog = await fetchStructuresCatalog({
        q: initialFilters.q,
        locality: initialFilters.locality,
        format: initialFilters.format,
        page: initialFilters.page,
        pageSize,
    });

    return (
        <div className="flex min-h-screen flex-col bg-brand-dark text-white selection:bg-brand-blue selection:text-white">
            <Navbar />
            <main className="flex-1">
                <StructuresHero
                    totalCount={catalog.count}
                    localitiesCount={catalog.facets.localities.length}
                    formatsCount={catalog.facets.formats.length}
                />

                <Suspense
                    fallback={
                        <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-12">
                            <div className="h-24 rounded-2xl bg-surface-raised animate-pulse" />
                        </div>
                    }
                >
                    <StructuresCatalogClient
                        structures={catalog.structures}
                        count={catalog.count}
                        page={catalog.page}
                        totalPages={catalog.totalPages}
                        facets={catalog.facets}
                        initialFilters={initialFilters}
                        fetchStatus={catalog.status}
                        errorMessage={catalog.errorMessage}
                    />
                </Suspense>
            </main>
            <Footer />
        </div>
    );
}
