import type {
    PublicStructure,
    StructureDimensions,
    StructureImage,
} from "./schemas";

export function formatDimensions(
    dimensions: StructureDimensions | null | undefined
): string | null {
    if (!dimensions) return null;
    if (dimensions.label) return dimensions.label;
    if (dimensions.width_m && dimensions.height_m) {
        return `${dimensions.width_m}m × ${dimensions.height_m}m`;
    }
    return null;
}

export function getStructureAddress(structure: PublicStructure): string | null {
    return structure.address?.trim() || structure.street?.trim() || null;
}

export function getStructureCoverImage(
    structure: PublicStructure
): StructureImage | null {
    if (structure.cover_image) return structure.cover_image;
    if (structure.gallery.length > 0) return structure.gallery[0];
    for (const face of structure.faces) {
        if (face.images.length > 0) return face.images[0];
    }
    return null;
}

export function getStructureGallery(structure: PublicStructure): StructureImage[] {
    const seen = new Set<string>();
    const images: StructureImage[] = [];

    const pushIfNew = (img: StructureImage | null | undefined) => {
        if (!img || seen.has(img.url)) return;
        seen.add(img.url);
        images.push(img);
    };

    pushIfNew(structure.cover_image);
    for (const img of structure.gallery) pushIfNew(img);
    for (const face of structure.faces) {
        for (const img of face.images) pushIfNew(img);
    }

    return images;
}

export function hasCoordinates(
    structure: PublicStructure
): structure is PublicStructure & { latitude: number; longitude: number } {
    return (
        typeof structure.latitude === "number" &&
        Number.isFinite(structure.latitude) &&
        typeof structure.longitude === "number" &&
        Number.isFinite(structure.longitude)
    );
}

export function hasRealMetrics(structure: PublicStructure): boolean {
    const metrics = structure.metrics;
    const hasSims = structure.simulations.length > 0;
    if (!metrics) return hasSims;
    return Boolean(
        metrics.potential_audience ||
            metrics.monthly_traffic ||
            metrics.audience_profile ||
            (metrics.seasonality && metrics.seasonality.length > 0) ||
            hasSims
    );
}
