import type { CSSProperties } from "react";
import { coverageLabels, type CoveragePoint } from "@/lib/coverage";

interface LocationsMarqueeProps {
    points: CoveragePoint[];
}

export function LocationsMarquee({ points }: LocationsMarqueeProps) {
    const labels = coverageLabels(points);

    return (
        <div className="relative overflow-hidden border-y border-white/10 py-5 bg-white/[0.015]">
            <div
                className="flex w-max animate-marquee animate-marquee-pause whitespace-nowrap"
                style={{ "--marquee-duration": "50s" } as CSSProperties}
            >
                {/* Dos copias iguales: al llegar a -50% el loop queda sin salto */}
                {[0, 1].map((copy) => (
                    <div key={copy} className="flex items-center gap-12 pr-12" aria-hidden={copy === 1}>
                        {labels.map((label, i) => (
                            <div key={label} className="flex items-center gap-12">
                                <span
                                    className={`text-2xl md:text-4xl font-black uppercase tracking-tighter ${
                                        i % 2 === 0 ? "text-white" : "text-white/30"
                                    }`}
                                >
                                    {label}
                                </span>
                                <div className={`w-2.5 h-2.5 rotate-45 ${i % 2 === 0 ? "bg-brand-blue" : "bg-white/20"}`} />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
            {/* Fades sutiles en los bordes */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-surface to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-surface to-transparent z-10" />
        </div>
    );
}
