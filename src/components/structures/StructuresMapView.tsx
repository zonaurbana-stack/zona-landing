"use client";

import dynamic from "next/dynamic";
import type { PublicStructure } from "@/lib/structures/schemas";
import { hasCoordinates } from "@/lib/structures/helpers";
import { MapPinOff } from "lucide-react";

const StructuresMapCanvas = dynamic(() => import("./StructuresMapCanvas"), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full bg-surface-raised flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 border-2 border-brand-blue border-t-transparent rounded-full animate-spin" />
                <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
                    Cargando mapa...
                </p>
            </div>
        </div>
    ),
});

interface StructuresMapViewProps {
    structures: PublicStructure[];
    heightClassName?: string;
    singleCenter?: [number, number];
    zoom?: number;
}

export function StructuresMapView({
    structures,
    heightClassName = "h-[520px] md:h-[620px]",
    singleCenter,
    zoom,
}: StructuresMapViewProps) {
    const withCoords = structures.filter(hasCoordinates);

    if (withCoords.length === 0 && !singleCenter) {
        return (
            <div
                className={`${heightClassName} w-full rounded-2xl bg-surface-raised border border-white/10 flex flex-col items-center justify-center text-center p-8`}
            >
                <MapPinOff className="w-10 h-10 text-neutral-400 mb-3" />
                <p className="text-base font-semibold text-white">
                    Sin ubicaciones geolocalizadas para estos filtros
                </p>
                <p className="text-sm text-neutral-400 mt-1 max-w-md">
                    Probá cambiar los filtros o volver a la vista de tarjetas para ver todas las estructuras disponibles.
                </p>
            </div>
        );
    }

    return (
        <div
            className={`${heightClassName} w-full rounded-2xl overflow-hidden border border-white/10 bg-surface-sunken relative`}
        >
            <StructuresMapCanvas
                structures={structures}
                singleCenter={singleCenter}
                zoom={zoom}
            />
        </div>
    );
}
