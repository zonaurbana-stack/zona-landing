import { SearchX, RotateCcw, ArrowDownRight, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CatalogFetchStatus } from "@/lib/structures/client";

interface StructuresEmptyStateProps {
    status: CatalogFetchStatus;
    hasFilters: boolean;
    errorMessage?: string;
    onResetFilters?: () => void;
}

export function StructuresEmptyState({
    status,
    hasFilters,
    errorMessage,
    onResetFilters,
}: StructuresEmptyStateProps) {
    const isBackendPending = status === "unavailable" || status === "unconfigured";
    const isError = status === "error";

    return (
        <div className="rounded-2xl bg-surface-raised border border-white/10 p-8 md:p-12 text-center space-y-5">
            <div className="w-12 h-12 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center mx-auto">
                {isError ? (
                    <AlertTriangle className="w-6 h-6 text-amber-400" />
                ) : (
                    <SearchX className="w-6 h-6 text-brand-blue" />
                )}
            </div>

            <div className="space-y-2 max-w-lg mx-auto">
                <h2 className="text-xl md:text-2xl font-bold text-white">
                    {isError
                        ? "No pudimos cargar el catálogo en este momento"
                        : isBackendPending
                          ? "Estamos preparando el catálogo comercial de estructuras"
                          : hasFilters
                            ? "No encontramos ubicaciones con esos filtros"
                            : "Aún no hay estructuras publicadas en el catálogo"}
                </h2>
                <p className="text-sm text-neutral-300 leading-relaxed">
                    {errorMessage ||
                        (hasFilters
                            ? "Probá limpiando los filtros o escribinos para consultar por ubicaciones en la zona que buscás."
                            : "Podés solicitar ubicaciones y una propuesta comercial directamente con nuestro asesor comercial.")}
                </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {hasFilters && onResetFilters && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onResetFilters}
                        className="gap-2 rounded-lg"
                    >
                        <RotateCcw className="w-4 h-4" />
                        Limpiar filtros
                    </Button>
                )}

                <a
                    href="#consulta-comercial"
                    className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-brand-blue hover:bg-brand-blue/90 text-sm font-semibold text-white transition-colors"
                >
                    Solicitar propuesta a medida
                    <ArrowDownRight className="w-4 h-4" />
                </a>
            </div>
        </div>
    );
}
