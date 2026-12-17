import { Compass, ArrowDownRight } from "lucide-react";

interface StructuresHeroProps {
    totalCount: number;
    localitiesCount: number;
    formatsCount: number;
}

export function StructuresHero({
    totalCount,
    localitiesCount,
    formatsCount,
}: StructuresHeroProps) {
    const hasStats = totalCount > 0;

    return (
        <section className="relative pt-32 pb-14 md:pt-40 md:pb-16 overflow-hidden border-b border-white/10 bg-surface-sunken">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.16),transparent_55%)]"
            />
            <div className="max-w-[1440px] mx-auto px-4 md:px-8 relative z-10">
                <div className="flex items-center gap-3 mb-4">
                    <span className="h-[2px] w-10 bg-brand-blue" />
                    <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-blue">
                        Catálogo Comercial
                    </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                    <div className="lg:col-span-8 space-y-4">
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tight leading-[0.98]">
                            Espacios publicitarios{" "}
                            <span className="text-white/55">de alto impacto</span>
                        </h1>
                        <p className="text-base md:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                            Explorá nuestras ubicaciones en vía pública, filtrá por localidad o formato y consultá por una propuesta comercial personalizada.
                        </p>
                    </div>

                    <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4">
                        {hasStats && (
                            <div className="grid grid-cols-3 gap-4 w-full sm:w-auto rounded-xl bg-white/[0.04] border border-white/10 px-5 py-3.5">
                                <div>
                                    <p className="text-2xl font-bold text-white leading-none">
                                        {totalCount}
                                    </p>
                                    <p className="text-[10px] uppercase tracking-widest text-neutral-400 mt-1">
                                        Espacios
                                    </p>
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-white leading-none">
                                        {localitiesCount}
                                    </p>
                                    <p className="text-[10px] uppercase tracking-widest text-neutral-400 mt-1">
                                        Localidades
                                    </p>
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-white leading-none">
                                        {formatsCount}
                                    </p>
                                    <p className="text-[10px] uppercase tracking-widest text-neutral-400 mt-1">
                                        Formatos
                                    </p>
                                </div>
                            </div>
                        )}

                        <a
                            href="#consulta-comercial"
                            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/80 hover:text-white transition-colors"
                        >
                            <Compass className="w-4 h-4 text-brand-blue" />
                            <span>Necesitás asesoramiento para elegir</span>
                            <ArrowDownRight className="w-4 h-4" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
