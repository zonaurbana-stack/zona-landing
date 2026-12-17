import Image from "next/image";
import { Users, Car, BarChart3, Sparkles } from "lucide-react";
import type { PublicStructure } from "@/lib/structures/schemas";
import { hasRealMetrics } from "@/lib/structures/helpers";

interface StructureMetricsSectionProps {
    structure: PublicStructure;
}

const NUMBER_FORMAT = new Intl.NumberFormat("es-AR");

export function StructureMetricsSection({
    structure,
}: StructureMetricsSectionProps) {
    // Ocultar por completo cuando todavía no existen métricas ni simulaciones reales.
    if (!hasRealMetrics(structure)) return null;

    const metrics = structure.metrics;
    const seasonality = metrics?.seasonality ?? [];
    const maxSeasonality = seasonality.reduce(
        (max, item) => Math.max(max, item.index),
        0
    );

    return (
        <section className="space-y-6">
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                Audiencia e impacto
            </h2>

            {(metrics?.potential_audience || metrics?.monthly_traffic) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {metrics.potential_audience && (
                        <div className="rounded-xl bg-surface-raised border border-white/10 p-5 flex items-start gap-4">
                            <div className="w-10 h-10 rounded-lg bg-brand-blue/15 border border-brand-blue/30 flex items-center justify-center shrink-0">
                                <Users className="w-5 h-5 text-brand-blue" />
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                                    Audiencia potencial estimada
                                </p>
                                <p className="text-2xl font-black text-white mt-1">
                                    {NUMBER_FORMAT.format(metrics.potential_audience)}
                                </p>
                            </div>
                        </div>
                    )}

                    {metrics.monthly_traffic && (
                        <div className="rounded-xl bg-surface-raised border border-white/10 p-5 flex items-start gap-4">
                            <div className="w-10 h-10 rounded-lg bg-brand-blue/15 border border-brand-blue/30 flex items-center justify-center shrink-0">
                                <Car className="w-5 h-5 text-brand-blue" />
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                                    Tránsito vehicular mensual
                                </p>
                                <p className="text-2xl font-black text-white mt-1">
                                    {NUMBER_FORMAT.format(metrics.monthly_traffic)}
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {metrics?.audience_profile && (
                <div className="rounded-2xl bg-surface-raised border border-white/10 p-5 md:p-6 space-y-2">
                    <div className="flex items-center gap-2 text-brand-blue">
                        <Sparkles className="w-4 h-4" />
                        <h3 className="text-xs font-bold uppercase tracking-[0.2em]">
                            Perfil de audiencia
                        </h3>
                    </div>
                    <p className="text-sm md:text-base text-neutral-200 leading-relaxed">
                        {metrics.audience_profile}
                    </p>
                </div>
            )}

            {seasonality.length > 0 && maxSeasonality > 0 && (
                <div className="rounded-2xl bg-surface-raised border border-white/10 p-5 md:p-6 space-y-4">
                    <div className="flex items-center gap-2 text-brand-blue">
                        <BarChart3 className="w-4 h-4" />
                        <h3 className="text-xs font-bold uppercase tracking-[0.2em]">
                            Estacionalidad
                        </h3>
                    </div>
                    <div className="grid grid-cols-6 sm:grid-cols-12 gap-2 items-end h-32 pt-2">
                        {seasonality.map((point) => {
                            const heightPct = Math.max(
                                8,
                                Math.round((point.index / maxSeasonality) * 100)
                            );
                            return (
                                <div
                                    key={point.period}
                                    className="flex flex-col items-center justify-end gap-1.5 h-full"
                                >
                                    <div
                                        style={{ height: `${heightPct}%` }}
                                        className="w-full rounded-t-md bg-brand-blue/80"
                                        title={`${point.period}: ${point.index}`}
                                    />
                                    <span className="text-[10px] text-neutral-400 truncate max-w-full">
                                        {point.period}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {structure.simulations.length > 0 && (
                <div className="space-y-3">
                    <h3 className="text-base font-bold text-white">
                        Simulaciones publicitarias
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {structure.simulations.map((sim, index) => (
                            <figure
                                key={`${sim.url}-${index}`}
                                className="rounded-xl overflow-hidden bg-surface-raised border border-white/10"
                            >
                                <div className="relative aspect-[16/10] w-full">
                                    <Image
                                        src={sim.url}
                                        alt={
                                            sim.alt ||
                                            `Simulación publicitaria — ${structure.name}`
                                        }
                                        fill
                                        sizes="(max-width: 640px) 100vw, 50vw"
                                        className="object-cover"
                                    />
                                    <span className="absolute bottom-2.5 left-3 rounded-md bg-black/75 border border-white/15 px-2 py-0.5 text-[10px] font-medium text-neutral-200 backdrop-blur-md">
                                        Recreación ilustrativa
                                    </span>
                                </div>
                                {sim.caption && (
                                    <figcaption className="px-4 py-2.5 text-xs text-neutral-300">
                                        {sim.caption}
                                    </figcaption>
                                )}
                            </figure>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}
