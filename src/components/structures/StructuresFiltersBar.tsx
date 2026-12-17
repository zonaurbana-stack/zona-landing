"use client";

import {
    Search,
    X,
    LayoutGrid,
    Map as MapIcon,
    SlidersHorizontal,
    Loader2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { CatalogFacets, CatalogFilters } from "@/lib/structures/filters";
import { hasActiveFilters } from "@/lib/structures/filters";

interface StructuresFiltersBarProps {
    filters: CatalogFilters;
    facets: CatalogFacets;
    resultCount: number;
    isLoading?: boolean;
    onChange: (patch: Partial<CatalogFilters>) => void;
    onReset: () => void;
}

export function StructuresFiltersBar({
    filters,
    facets,
    resultCount,
    isLoading = false,
    onChange,
    onReset,
}: StructuresFiltersBarProps) {
    const active = hasActiveFilters(filters);

    return (
        <div className="rounded-2xl bg-surface-raised border border-white/10 p-4 md:p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                {/* Buscador */}
                <div className="md:col-span-6 relative">
                    <Search
                        aria-hidden="true"
                        className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                    <Input
                        type="search"
                        value={filters.q}
                        onChange={(e) => onChange({ q: e.target.value, page: 1 })}
                        placeholder="Buscar por ubicación, ruta, calle o localidad..."
                        aria-label="Buscar por ubicación"
                        className="pl-10 bg-surface-sunken/80 border-white/10 rounded-lg"
                    />
                </div>

                {/* Localidad */}
                <div className="md:col-span-3">
                    <select
                        aria-label="Filtrar por localidad"
                        value={filters.locality}
                        onChange={(e) =>
                            onChange({ locality: e.target.value, page: 1 })
                        }
                        className="h-11 w-full rounded-lg bg-surface-sunken/80 border border-white/10 px-3 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                    >
                        <option value="">Todas las localidades</option>
                        {facets.localities.map((loc) => (
                            <option
                                key={loc}
                                value={loc}
                                className="bg-neutral-900"
                            >
                                {loc}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Formato */}
                <div className="md:col-span-3">
                    <select
                        aria-label="Filtrar por formato"
                        value={filters.format}
                        onChange={(e) =>
                            onChange({ format: e.target.value, page: 1 })
                        }
                        className="h-11 w-full rounded-lg bg-surface-sunken/80 border border-white/10 px-3 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                    >
                        <option value="">Todos los formatos</option>
                        {facets.formats.map((fmt) => (
                            <option
                                key={fmt.type}
                                value={fmt.type}
                                className="bg-neutral-900"
                            >
                                {fmt.label}
                                {fmt.count > 0 ? ` (${fmt.count})` : ""}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Fila inferior: contador, limpiar filtros y toggle tarjetas/mapa */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 text-sm text-neutral-300">
                        {isLoading ? (
                            <Loader2 className="w-4 h-4 text-brand-blue animate-spin" />
                        ) : (
                            <SlidersHorizontal className="w-4 h-4 text-brand-blue" />
                        )}
                        <span>
                            <strong className="text-white font-semibold">
                                {resultCount}
                            </strong>{" "}
                            {resultCount === 1
                                ? "ubicación encontrada"
                                : "ubicaciones encontradas"}
                        </span>
                    </span>

                    {active && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={onReset}
                            className="h-8 px-2.5 text-xs text-neutral-300 hover:text-white gap-1.5 rounded-md"
                        >
                            <X className="w-3.5 h-3.5" />
                            Limpiar filtros
                        </Button>
                    )}
                </div>

                <div
                    role="group"
                    aria-label="Modo de visualización"
                    className="inline-flex items-center rounded-lg bg-surface-sunken p-1 border border-white/10"
                >
                    <button
                        type="button"
                        onClick={() => onChange({ view: "grid" })}
                        aria-pressed={filters.view === "grid"}
                        className={
                            filters.view === "grid"
                                ? "inline-flex items-center gap-1.5 rounded-md bg-brand-blue px-3 py-1.5 text-xs font-semibold text-white transition-colors"
                                : "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-neutral-300 hover:text-white transition-colors"
                        }
                    >
                        <LayoutGrid className="w-3.5 h-3.5" />
                        Tarjetas
                    </button>
                    <button
                        type="button"
                        onClick={() => onChange({ view: "map" })}
                        aria-pressed={filters.view === "map"}
                        className={
                            filters.view === "map"
                                ? "inline-flex items-center gap-1.5 rounded-md bg-brand-blue px-3 py-1.5 text-xs font-semibold text-white transition-colors"
                                : "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-neutral-300 hover:text-white transition-colors"
                        }
                    >
                        <MapIcon className="w-3.5 h-3.5" />
                        Mapa
                    </button>
                </div>
            </div>
        </div>
    );
}
