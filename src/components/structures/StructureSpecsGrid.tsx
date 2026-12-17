import {
    Compass,
    Navigation,
    Maximize2,
    MapPin,
    Sparkles,
} from "lucide-react";
import type { PublicStructure } from "@/lib/structures/schemas";
import {
    formatDimensions,
    getStructureAddress,
} from "@/lib/structures/helpers";
import { getFormatIcon } from "@/components/ui/formatIcons";

interface StructureSpecsGridProps {
    structure: PublicStructure;
}

export function StructureSpecsGrid({ structure }: StructureSpecsGridProps) {
    const FormatIcon = getFormatIcon(structure.format_type);
    const dimensions = formatDimensions(structure.dimensions);
    const address = getStructureAddress(structure);

    const specs: Array<{
        label: string;
        value: string;
        icon: React.ComponentType<{ className?: string }>;
    }> = [
        {
            label: "Formato",
            value: structure.format_label,
            icon: FormatIcon,
        },
        {
            label: "Ubicación",
            value: address
                ? `${structure.locality} · ${address}`
                : structure.locality,
            icon: MapPin,
        },
    ];

    if (dimensions) {
        specs.push({
            label: "Dimensiones",
            value: dimensions,
            icon: Maximize2,
        });
    }

    if (structure.orientation) {
        specs.push({
            label: "Orientación",
            value: structure.orientation,
            icon: Compass,
        });
    }

    if (structure.traffic_direction) {
        specs.push({
            label: "Sentido de circulación",
            value: structure.traffic_direction,
            icon: Navigation,
        });
    }

    return (
        <section className="space-y-6">
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                Especificaciones técnicas
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {specs.map((spec) => {
                    const Icon = spec.icon;
                    return (
                        <div
                            key={spec.label}
                            className="rounded-xl bg-surface-raised border border-white/10 p-4 flex items-start gap-3.5"
                        >
                            <div className="w-9 h-9 rounded-lg bg-brand-blue/15 border border-brand-blue/30 flex items-center justify-center shrink-0">
                                <Icon className="w-4 h-4 text-brand-blue" />
                            </div>
                            <div>
                                <p className="text-[11px] uppercase tracking-wider text-neutral-400 font-semibold">
                                    {spec.label}
                                </p>
                                <p className="text-sm md:text-base font-semibold text-white mt-0.5">
                                    {spec.value}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>

            {structure.features.length > 0 && (
                <div className="rounded-2xl bg-surface-raised border border-white/10 p-5 md:p-6 space-y-3">
                    <div className="flex items-center gap-2 text-brand-blue">
                        <Sparkles className="w-4 h-4" />
                        <h3 className="text-xs font-bold uppercase tracking-[0.2em]">
                            Características diferenciales
                        </h3>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {structure.features.map((feature) => (
                            <li
                                key={feature}
                                className="flex items-start gap-2 text-sm text-neutral-200"
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </section>
    );
}
