import Image from "next/image";
import Link from "next/link";
import {
    MapPin,
    Maximize2,
    ArrowUpRight,
    Layers,
    ImageOff,
    Star,
} from "lucide-react";
import type { PublicStructure } from "@/lib/structures/schemas";
import {
    formatDimensions,
    getStructureCoverImage,
} from "@/lib/structures/helpers";
import { FormatTypeIcon } from "@/components/ui/FormatTypeIcon";

interface StructureCardProps {
    structure: PublicStructure;
    onRequestProposal?: (structure: PublicStructure) => void;
}

export function StructureCard({
    structure,
    onRequestProposal,
}: StructureCardProps) {
    const cover = getStructureCoverImage(structure);
    const dimensionsLabel = formatDimensions(structure.dimensions);
    const detailHref = `/estructuras/${structure.slug}`;

    return (
        <article className="group flex flex-col rounded-2xl bg-surface-raised border border-white/10 overflow-hidden hover:border-white/25 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.22)]">
            {/* Fotografía */}
            <Link
                href={detailHref}
                className="relative aspect-[16/10] w-full overflow-hidden bg-surface-sunken block"
            >
                {cover ? (
                    <Image
                        src={cover.url}
                        alt={cover.alt || `${structure.name} en ${structure.locality}`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-neutral-500">
                        <ImageOff className="w-7 h-7" />
                        <span className="text-xs">Fotografía en actualización</span>
                    </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25 pointer-events-none" />

                {/* Badge de ubicación destacada */}
                {structure.is_featured && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-brand-blue/90 border border-white/20 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md shadow-sm">
                        <Star className="w-3 h-3 fill-white" />
                        Destacada
                    </span>
                )}

                {/* Cantidad de caras si es multicara */}
                {structure.faces.length > 1 && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/70 border border-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                        <Layers className="w-3 h-3 text-brand-blue" />
                        {structure.faces.length} caras
                    </span>
                )}

                {/* Etiqueta de imagen ilustrativa (recreación IA) */}
                {cover?.is_illustrative && (
                    <span className="absolute bottom-2.5 left-3 rounded-md bg-black/75 border border-white/15 px-2 py-0.5 text-[10px] font-medium text-neutral-200 backdrop-blur-md">
                        Imagen ilustrativa
                    </span>
                )}
            </Link>

            {/* Contenido */}
            <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-1.5 text-xs text-neutral-300 mb-1.5">
                    <MapPin className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                    <span className="truncate">{structure.locality}</span>
                </div>

                <Link href={detailHref} className="group/title">
                    <h3 className="text-lg font-bold text-white tracking-tight leading-snug group-hover/title:text-brand-blue transition-colors line-clamp-2">
                        {structure.name}
                    </h3>
                </Link>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-neutral-300">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.06] border border-white/10 px-2.5 py-1">
                        <FormatTypeIcon
                            type={structure.format_type}
                            className="w-3.5 h-3.5 text-brand-blue shrink-0"
                        />
                        {structure.format_label}
                    </span>

                    {dimensionsLabel && (
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.06] border border-white/10 px-2.5 py-1">
                            <Maximize2 className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                            {dimensionsLabel}
                        </span>
                    )}
                </div>

                {/* CTAs */}
                <div className="mt-auto pt-5">
                    <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                        <Link
                            href={detailHref}
                            className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-lg border border-white/15 bg-white/[0.03] hover:bg-white/10 text-xs font-semibold text-white transition-colors"
                        >
                            Ver ficha
                            <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>

                        {onRequestProposal ? (
                            <button
                                type="button"
                                onClick={() => onRequestProposal(structure)}
                                className="flex-1 inline-flex items-center justify-center h-10 px-3 rounded-lg bg-brand-blue hover:bg-brand-blue/90 text-xs font-semibold text-white transition-colors"
                            >
                                Consultar por esta ubicación
                            </button>
                        ) : (
                            <Link
                                href={`${detailHref}#consulta-comercial`}
                                className="flex-1 inline-flex items-center justify-center h-10 px-3 rounded-lg bg-brand-blue hover:bg-brand-blue/90 text-xs font-semibold text-white transition-colors"
                            >
                                Consultar por esta ubicación
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
}
