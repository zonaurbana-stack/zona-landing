"use client";

import Image from "next/image";
import { Compass, Navigation, Maximize2, Check, ImageOff } from "lucide-react";
import type { StructureFace } from "@/lib/structures/schemas";
import { formatDimensions } from "@/lib/structures/helpers";

interface StructureFacesSectionProps {
    faces: StructureFace[];
    selectedFaceId?: number | null;
    onSelectFace?: (face: StructureFace) => void;
}

export function StructureFacesSection({
    faces,
    selectedFaceId,
    onSelectFace,
}: StructureFacesSectionProps) {
    if (faces.length === 0) return null;

    return (
        <section className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                    <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                        Caras de la estructura
                    </h2>
                    <p className="text-sm text-neutral-400 mt-1">
                        Seleccioná una cara específica si querés consultar por una orientación en particular.
                    </p>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    {faces.length} {faces.length === 1 ? "cara" : "caras"}
                </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {faces.map((face) => {
                    const dimensions = formatDimensions(face.dimensions);
                    const primaryImage = face.images[0] ?? null;
                    const isSelected = selectedFaceId === face.id;

                    return (
                        <article
                            key={face.id}
                            className={`rounded-2xl bg-surface-raised border overflow-hidden transition-all ${
                                isSelected
                                    ? "border-brand-blue ring-1 ring-brand-blue/60"
                                    : "border-white/10"
                            }`}
                        >
                            <div className="relative aspect-[16/9] w-full bg-surface-sunken">
                                {primaryImage ? (
                                    <Image
                                        src={primaryImage.url}
                                        alt={primaryImage.alt || face.label}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        className="object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 text-neutral-500">
                                        <ImageOff className="w-6 h-6" />
                                        <span className="text-xs">Sin fotografía cargada</span>
                                    </div>
                                )}

                                {primaryImage?.is_illustrative && (
                                    <span className="absolute bottom-2.5 left-3 rounded-md bg-black/75 border border-white/15 px-2 py-0.5 text-[10px] font-medium text-neutral-200 backdrop-blur-md">
                                        Imagen ilustrativa
                                    </span>
                                )}
                            </div>

                            <div className="p-5 space-y-3">
                                <h3 className="text-base font-bold text-white">
                                    {face.label}
                                </h3>

                                <div className="space-y-1.5 text-xs text-neutral-300">
                                    {face.orientation && (
                                        <p className="flex items-center gap-2">
                                            <Compass className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                                            <span>Orientación: {face.orientation}</span>
                                        </p>
                                    )}
                                    {face.traffic_direction && (
                                        <p className="flex items-center gap-2">
                                            <Navigation className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                                            <span>Sentido: {face.traffic_direction}</span>
                                        </p>
                                    )}
                                    {dimensions && (
                                        <p className="flex items-center gap-2">
                                            <Maximize2 className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                                            <span>Medidas: {dimensions}</span>
                                        </p>
                                    )}
                                </div>

                                {onSelectFace && (
                                    <button
                                        type="button"
                                        onClick={() => onSelectFace(face)}
                                        className={
                                            isSelected
                                                ? "mt-2 w-full inline-flex items-center justify-center gap-1.5 h-9 rounded-lg bg-brand-blue text-xs font-semibold text-white"
                                                : "mt-2 w-full inline-flex items-center justify-center gap-1.5 h-9 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/10 text-xs font-semibold text-white transition-colors"
                                        }
                                    >
                                        {isSelected && <Check className="w-3.5 h-3.5" />}
                                        {isSelected
                                            ? "Seleccionada para consultar"
                                            : "Consultar por esta cara"}
                                    </button>
                                )}
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
