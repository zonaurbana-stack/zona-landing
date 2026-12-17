import { ExternalLink, MapPin } from "lucide-react";
import type { PublicStructure } from "@/lib/structures/schemas";
import { getStructureAddress, hasCoordinates } from "@/lib/structures/helpers";

interface StructureLocationMapProps {
    structure: PublicStructure;
}

export function StructureLocationMap({ structure }: StructureLocationMapProps) {
    if (!hasCoordinates(structure)) return null;

    const address = getStructureAddress(structure);
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${structure.latitude},${structure.longitude}`;

    return (
        <section className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                        Ubicación en el mapa
                    </h2>
                    <p className="text-sm text-neutral-300 mt-1 flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-brand-blue shrink-0" />
                        <span>
                            {structure.locality}
                            {address ? ` · ${address}` : ""}
                        </span>
                    </p>
                </div>

                <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-white/[0.06] hover:bg-brand-blue border border-white/10 hover:border-brand-blue rounded-lg px-3.5 py-2 transition-colors"
                >
                    Abrir en Google Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                </a>
            </div>

            <iframe
                title={`Mapa de ${structure.name}`}
                src={`https://maps.google.com/maps?q=${structure.latitude},${structure.longitude}&z=15&hl=es&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="block w-full h-[300px] md:h-[390px] rounded-xl border border-white/10"
            />
        </section>
    );
}
