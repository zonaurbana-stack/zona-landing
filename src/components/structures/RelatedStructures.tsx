import type { PublicStructure } from "@/lib/structures/schemas";
import { StructureCard } from "./StructureCard";

interface RelatedStructuresProps {
    structures: PublicStructure[];
}

export function RelatedStructures({ structures }: RelatedStructuresProps) {
    if (structures.length === 0) return null;

    return (
        <section className="space-y-6 pt-8 border-t border-white/10">
            <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                    Seguí explorando
                </p>
                <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight mt-1">
                    Otras ubicaciones relacionadas
                </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {structures.map((item) => (
                    <StructureCard key={item.id} structure={item} />
                ))}
            </div>
        </section>
    );
}
