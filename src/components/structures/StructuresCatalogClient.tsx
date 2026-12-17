"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Info } from "lucide-react";
import type { PublicStructure } from "@/lib/structures/schemas";
import type { CatalogFetchStatus } from "@/lib/structures/client";
import {
    buildCatalogQueryString,
    hasActiveFilters,
    type CatalogFacets,
    type CatalogFilters,
} from "@/lib/structures/filters";
import { StructuresFiltersBar } from "./StructuresFiltersBar";
import { StructureCard } from "./StructureCard";
import { StructuresMapView } from "./StructuresMapView";
import { StructuresPagination } from "./StructuresPagination";
import { StructuresEmptyState } from "./StructuresEmptyState";
import { CommercialAdvisorCard } from "@/components/commercial/CommercialAdvisorCard";
import {
    CommercialInquiryForm,
    type CommercialInquiryContext,
} from "@/components/commercial/CommercialInquiryForm";

interface StructuresCatalogClientProps {
    structures: PublicStructure[];
    count: number;
    page: number;
    totalPages: number;
    facets: CatalogFacets;
    initialFilters: CatalogFilters;
    fetchStatus: CatalogFetchStatus;
    errorMessage?: string;
}

export function StructuresCatalogClient({
    structures,
    count,
    page,
    totalPages,
    facets,
    initialFilters,
    fetchStatus,
    errorMessage,
}: StructuresCatalogClientProps) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [searchDraftState, setSearchDraftState] = useState<{
        baseQ: string;
        value: string;
    } | null>(null);
    const [selectedInquiry, setSelectedInquiry] =
        useState<CommercialInquiryContext>({
            originPath: "/estructuras",
        });
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const searchDraft =
        searchDraftState && searchDraftState.baseQ === initialFilters.q
            ? searchDraftState.value
            : initialFilters.q;

    useEffect(() => {
        return () => {
            if (debounceRef.current) clearTimeout(debounceRef.current);
        };
    }, []);

    function navigateWithFilters(next: CatalogFilters, replace = false) {
        const qs = buildCatalogQueryString(next);
        const target = qs ? `/estructuras?${qs}` : "/estructuras";
        startTransition(() => {
            if (replace) {
                router.replace(target, { scroll: false });
            } else {
                router.push(target, { scroll: false });
            }
        });
    }

    function handleFiltersChange(patch: Partial<CatalogFilters>) {
        const isFilterChange =
            patch.q !== undefined ||
            patch.locality !== undefined ||
            patch.format !== undefined;
        const isViewChange =
            patch.view !== undefined && patch.view !== initialFilters.view;

        const next: CatalogFilters = {
            ...initialFilters,
            ...patch,
            page:
                isFilterChange || isViewChange
                    ? 1
                    : (patch.page ?? initialFilters.page),
        };

        if (patch.q !== undefined) {
            setSearchDraftState({ baseQ: initialFilters.q, value: patch.q });
            if (debounceRef.current) clearTimeout(debounceRef.current);
            debounceRef.current = setTimeout(() => {
                navigateWithFilters(next, true);
            }, 350);
            return;
        }

        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
            debounceRef.current = null;
        }
        navigateWithFilters(next, false);
    }

    function handleResetFilters() {
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
            debounceRef.current = null;
        }
        setSearchDraftState(null);
        navigateWithFilters(
            {
                q: "",
                locality: "",
                format: "",
                page: 1,
                view: initialFilters.view,
            },
            false
        );
    }

    function handleRequestProposal(structure: PublicStructure) {
        setSelectedInquiry({
            structureInterest: `${structure.name} — ${structure.locality} (${structure.format_label})`,
            erpLocationId: structure.erp_location_id,
            erpStructureId: structure.erp_structure_id,
            erpFaceId: null,
            originPath: `/estructuras/${structure.slug}`,
        });
        const target = document.getElementById("consulta-comercial");
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    const activeFilters = hasActiveFilters(initialFilters);
    const effectiveFilters: CatalogFilters = {
        ...initialFilters,
        q: searchDraft,
    };

    const showPartialMapNotice =
        initialFilters.view === "map" && count > structures.length;

    return (
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-10 md:py-14 space-y-10">
            <StructuresFiltersBar
                filters={effectiveFilters}
                facets={facets}
                resultCount={count}
                isLoading={isPending}
                onChange={handleFiltersChange}
                onReset={handleResetFilters}
            />

            <div
                aria-busy={isPending}
                className={
                    isPending
                        ? "opacity-65 transition-opacity duration-200"
                        : "transition-opacity duration-200"
                }
            >
                {structures.length === 0 ? (
                    <StructuresEmptyState
                        status={fetchStatus}
                        hasFilters={activeFilters}
                        errorMessage={errorMessage}
                        onResetFilters={handleResetFilters}
                    />
                ) : initialFilters.view === "map" ? (
                    <div className="space-y-4">
                        {showPartialMapNotice && (
                            <div className="rounded-xl bg-surface-raised border border-white/10 px-4 py-3 text-xs sm:text-sm text-neutral-300 flex items-start gap-2.5">
                                <Info className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                                <p>
                                    Mostrando{" "}
                                    <strong className="text-white">
                                        {structures.length}
                                    </strong>{" "}
                                    de{" "}
                                    <strong className="text-white">{count}</strong>{" "}
                                    ubicaciones (página {page} de {totalPages}). Usá
                                    los filtros de localidad o formato para acotar el
                                    mapa.
                                </p>
                            </div>
                        )}

                        <StructuresMapView structures={structures} />

                        <StructuresPagination
                            page={page}
                            totalPages={totalPages}
                            onPageChange={(nextPage) => {
                                handleFiltersChange({ page: nextPage });
                                window.scrollTo({ top: 260, behavior: "smooth" });
                            }}
                        />
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {structures.map((structure) => (
                                <StructureCard
                                    key={structure.id}
                                    structure={structure}
                                    onRequestProposal={handleRequestProposal}
                                />
                            ))}
                        </div>

                        <StructuresPagination
                            page={page}
                            totalPages={totalPages}
                            onPageChange={(nextPage) => {
                                handleFiltersChange({ page: nextPage });
                                window.scrollTo({ top: 260, behavior: "smooth" });
                            }}
                        />
                    </>
                )}
            </div>

            {/* Sección comercial al pie del catálogo */}
            <section
                id="consulta-comercial"
                className="pt-8 border-t border-white/10 scroll-mt-28"
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                    <div className="lg:col-span-4 space-y-4">
                        <CommercialAdvisorCard
                            subject={
                                selectedInquiry.structureInterest
                                    ? `Consulta comercial — ${selectedInquiry.structureInterest}`
                                    : undefined
                            }
                        />
                    </div>
                    <div className="lg:col-span-8">
                        <CommercialInquiryForm
                            context={selectedInquiry}
                            title="¿Buscás una ubicación específica?"
                            subtitle="Solicitá una propuesta comercial armada según los corredores, localidades y formatos que necesita tu campaña."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
}
