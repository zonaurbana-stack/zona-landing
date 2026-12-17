"use client";

import { useState } from "react";
import type { PublicStructure, StructureFace } from "@/lib/structures/schemas";
import { getStructureGallery } from "@/lib/structures/helpers";
import { StructureDetailHero } from "./StructureDetailHero";
import { StructureGallery } from "./StructureGallery";
import { StructureSpecsGrid } from "./StructureSpecsGrid";
import { StructureFacesSection } from "./StructureFacesSection";
import { StructureLocationMap } from "./StructureLocationMap";
import { StructureMetricsSection } from "./StructureMetricsSection";
import { RelatedStructures } from "./RelatedStructures";
import { MobileStickyCta } from "./MobileStickyCta";
import { CommercialAdvisorCard } from "@/components/commercial/CommercialAdvisorCard";
import { CommercialInquiryForm } from "@/components/commercial/CommercialInquiryForm";

interface StructureDetailViewProps {
    structure: PublicStructure;
    related: PublicStructure[];
    /** Permite reutilizar esta vista en futuras propuestas privadas (/p/[token]) ocultando el formulario público si se desea. */
    showPublicInquiry?: boolean;
    showBackLink?: boolean;
}

export function StructureDetailView({
    structure,
    related,
    showPublicInquiry = true,
    showBackLink = true,
}: StructureDetailViewProps) {
    const [selectedFace, setSelectedFace] = useState<StructureFace | null>(structure.faces.length === 1 ? structure.faces[0] : null);
    const gallery = getStructureGallery(structure);

    const structureInterest = selectedFace
        ? `${structure.name} — ${structure.locality} (${selectedFace.label})`
        : `${structure.name} — ${structure.locality} (${structure.format_label})`;

    function handleSelectFace(face: StructureFace) {
        setSelectedFace((prev) => (prev?.id === face.id ? null : face));
        const target = document.getElementById("consulta-comercial");
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    return (
        <div className="pb-24 md:pb-16">
            <StructureDetailHero
                structure={structure}
                showBackLink={showBackLink}
            />

            <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-10 md:py-14 space-y-12">
                <StructureGallery
                    images={gallery}
                    structureName={structure.name}
                />

                <StructureSpecsGrid structure={structure} />

                <StructureFacesSection
                    faces={structure.faces}
                    selectedFaceId={selectedFace?.id ?? null}
                    onSelectFace={showPublicInquiry ? handleSelectFace : undefined}
                />

                <StructureLocationMap structure={structure} />

                <StructureMetricsSection structure={structure} />

                {showPublicInquiry && (
                    <section
                        id="consulta-comercial"
                        className="pt-8 border-t border-white/10 scroll-mt-28"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                            <div className="lg:col-span-4">
                                <CommercialAdvisorCard
                                    subject={`Consulta comercial — ${structureInterest}`}
                                />
                            </div>
                            <div className="lg:col-span-8">
                                <CommercialInquiryForm
                                    context={{
                                        structureInterest,
                                        erpLocationId: structure.erp_location_id,
                                        erpStructureId: structure.erp_structure_id,
                                        erpFaceId: selectedFace?.erp_face_id ?? null,
                                        originPath: `/estructuras/${structure.slug}`,
                                    }}
                                    title="Consultar por esta ubicación"
                                    subtitle="Completá el formulario y recibí asesoramiento directo y una propuesta comercial para tu marca."
                                />
                            </div>
                        </div>
                    </section>
                )}

                <RelatedStructures structures={related} />
            </div>

            {showPublicInquiry && (
                <MobileStickyCta
                    label="Consultar por esta ubicación"
                    subtitle={structure.locality}
                />
            )}
        </div>
    );
}
