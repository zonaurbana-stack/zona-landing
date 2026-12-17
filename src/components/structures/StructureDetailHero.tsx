import Image from "next/image";
import Link from "next/link";
import {
    MapPin,
    ArrowLeft,
    ArrowDownRight,
    Layers,
    ImageOff,
    Star,
} from "lucide-react";
import type { PublicStructure } from "@/lib/structures/schemas";
import {
    getStructureAddress,
    getStructureCoverImage,
} from "@/lib/structures/helpers";
import { FormatTypeIcon } from "@/components/ui/FormatTypeIcon";

interface StructureDetailHeroProps {
    structure: PublicStructure;
    showBackLink?: boolean;
    ctaHref?: string;
    ctaLabel?: string;
}

export function StructureDetailHero({
    structure,
    showBackLink = true,
    ctaHref = "#consulta-comercial",
    ctaLabel = "Consultar por esta ubicación",
}: StructureDetailHeroProps) {
    const cover = getStructureCoverImage(structure);
    const address = getStructureAddress(structure);

    return (
        <section className="pt-28 pb-8 md:pt-36 md:pb-12 bg-surface-sunken border-b border-white/10">
            <div className="max-w-[1440px] mx-auto px-4 md:px-8 space-y-6">
                {showBackLink && (
                    <Link
                        href="/estructuras"
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-300 hover:text-white transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 text-brand-blue" />
                        Volver al catálogo de estructuras
                    </Link>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                    {/* Fotografía principal de gran impacto */}
                    <div className="lg:col-span-7">
                        <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-surface-raised border border-white/10 shadow-[0_16px_48px_rgba(0,0,0,0.4)]">
                            {cover ? (
                                <Image
                                    src={cover.url}
                                    alt={cover.alt || `${structure.name} en ${structure.locality}`}
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 60vw"
                                    className="object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-neutral-500">
                                    <ImageOff className="w-10 h-10" />
                                    <span className="text-sm">Fotografía principal en actualización</span>
                                </div>
                            )}

                            {structure.is_featured && (
                                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-brand-blue/90 border border-white/20 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                                    <Star className="w-3.5 h-3.5 fill-white" />
                                    Ubicación destacada
                                </span>
                            )}

                            {cover?.is_illustrative && (
                                <span className="absolute bottom-3 left-4 rounded-md bg-black/75 border border-white/15 px-2.5 py-1 text-[11px] font-medium text-neutral-200 backdrop-blur-md">
                                    Recreación ilustrativa
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Información comercial principal */}
                    <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                        <div className="space-y-4">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-blue/15 border border-brand-blue/35 px-2.5 py-1 text-xs font-semibold text-white">
                                    <FormatTypeIcon
                                        type={structure.format_type}
                                        className="w-3.5 h-3.5 text-brand-blue"
                                    />
                                    {structure.format_label}
                                </span>

                                {structure.faces.length > 1 && (
                                    <span className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.06] border border-white/10 px-2.5 py-1 text-xs font-medium text-neutral-200">
                                        <Layers className="w-3.5 h-3.5 text-brand-blue" />
                                        {structure.faces.length} caras
                                    </span>
                                )}
                            </div>

                            <h1 className="inline-block rounded-lg border-2 border-white/80 bg-surface-sunken px-4 py-3 font-sans text-2xl sm:text-3xl font-semibold uppercase tracking-wide leading-tight text-white">
                                {structure.name}
                            </h1>

                            <div className="flex items-start gap-2 text-neutral-200">
                                <MapPin className="w-4 h-4 text-brand-blue shrink-0 mt-1" />
                                <p className="text-sm md:text-base">
                                    <span className="font-semibold text-white">
                                        {structure.locality}
                                    </span>
                                    {address ? ` · ${address}` : ""}
                                </p>
                            </div>

                            {structure.description && (
                                <p className="text-sm md:text-base text-neutral-300 leading-relaxed">
                                    {structure.description}
                                </p>
                            )}
                        </div>

                        <div className="pt-2 space-y-3">
                            <a
                                href={ctaHref}
                                className="w-full inline-flex items-center justify-center gap-2 h-13 px-6 rounded-xl bg-brand-blue hover:bg-brand-blue/90 text-base font-bold text-white shadow-[0_8px_24px_rgba(220,38,38,0.35)] transition-all"
                            >
                                {ctaLabel}
                                <ArrowDownRight className="w-5 h-5" />
                            </a>
                            <p className="text-xs text-neutral-400 text-center">
                                Recibí asesoramiento directo y una propuesta comercial a medida sin compromiso.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
