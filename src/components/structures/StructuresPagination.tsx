"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface StructuresPaginationProps {
    page: number;
    totalPages: number;
    onPageChange: (nextPage: number) => void;
}

export function StructuresPagination({
    page,
    totalPages,
    onPageChange,
}: StructuresPaginationProps) {
    if (totalPages <= 1) return null;

    const pages: number[] = [];
    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, page + 2);
    for (let i = start; i <= end; i += 1) {
        pages.push(i);
    }

    return (
        <nav
            aria-label="Paginación de estructuras"
            className="flex items-center justify-center gap-2 pt-8"
        >
            <button
                type="button"
                disabled={page <= 1}
                onClick={() => onPageChange(page - 1)}
                className="inline-flex items-center gap-1 h-10 px-3.5 rounded-lg border border-white/10 bg-surface-raised text-sm text-white hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Anterior</span>
            </button>

            <div className="flex items-center gap-1.5">
                {pages.map((p) => (
                    <button
                        key={p}
                        type="button"
                        aria-current={p === page ? "page" : undefined}
                        onClick={() => onPageChange(p)}
                        className={
                            p === page
                                ? "h-10 min-w-10 px-3 rounded-lg bg-brand-blue text-sm font-bold text-white"
                                : "h-10 min-w-10 px-3 rounded-lg border border-white/10 bg-surface-raised text-sm text-neutral-300 hover:text-white hover:bg-white/10 transition-colors"
                        }
                    >
                        {p}
                    </button>
                ))}
            </div>

            <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => onPageChange(page + 1)}
                className="inline-flex items-center gap-1 h-10 px-3.5 rounded-lg border border-white/10 bg-surface-raised text-sm text-white hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
                <span className="hidden sm:inline">Siguiente</span>
                <ChevronRight className="w-4 h-4" />
            </button>
        </nav>
    );
}
