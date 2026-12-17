import { z } from "zod";

const MAX_PG_INT32 = 2_147_483_647;

/**
 * Identificador numérico entero positivo (int32).
 * Rechaza strings con prefijos heredados (ej. "str_104", "loc_42", "face_201")
 * y cualquier valor <= 0.
 */
export const PositiveIntIdSchema = z.preprocess((val) => {
    if (typeof val === "number") return val;
    if (typeof val === "string" && /^\d+$/.test(val.trim())) {
        return Number.parseInt(val.trim(), 10);
    }
    return val;
}, z.number().int().positive().max(MAX_PG_INT32));

function isSafeImageUrl(url: string): boolean {
    if (url.startsWith("/")) return true;
    try {
        const parsed = new URL(url);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
        return false;
    }
}

export const StructureImageSchema = z.object({
    url: z.string().trim().min(1).refine(isSafeImageUrl, "URL de imagen inválida"),
    alt: z.string().trim().optional().default(""),
    caption: z.string().trim().nullable().optional(),
    is_illustrative: z.boolean().optional().default(false),
});

export type StructureImage = z.infer<typeof StructureImageSchema>;

const RawDimensionsObjectSchema = z.object({
    width_m: z.coerce.number().positive().nullable().optional(),
    height_m: z.coerce.number().positive().nullable().optional(),
    label: z.string().trim().min(1).nullable().optional(),
});

export const StructureDimensionsSchema = z
    .union([
        RawDimensionsObjectSchema,
        z
            .string()
            .trim()
            .min(1)
            .transform((label) => ({ width_m: null, height_m: null, label })),
    ])
    .nullable()
    .optional()
    .transform((val) => {
        if (!val) return null;
        const width = val.width_m ?? null;
        const height = val.height_m ?? null;
        const label =
            val.label?.trim() ||
            (width && height ? `${width}m x ${height}m` : null);
        if (!width && !height && !label) return null;
        return { width_m: width, height_m: height, label };
    });

export type StructureDimensions = NonNullable<
    z.infer<typeof StructureDimensionsSchema>
>;

export const StructureFaceSchema = z.object({
    id: PositiveIntIdSchema,
    erp_face_id: PositiveIntIdSchema.nullable().optional().default(null),
    label: z.string().trim().min(1),
    orientation: z.string().trim().nullable().optional(),
    traffic_direction: z.string().trim().nullable().optional(),
    dimensions: StructureDimensionsSchema,
    images: z.array(StructureImageSchema).optional().default([]),
});

export type StructureFace = z.infer<typeof StructureFaceSchema>;

export const SeasonalityPointSchema = z.object({
    period: z.string().trim().min(1),
    index: z.coerce.number().min(0),
});

export const StructureMetricsSchema = z
    .object({
        potential_audience: z.coerce.number().positive().nullable().optional(),
        monthly_traffic: z.coerce.number().positive().nullable().optional(),
        audience_profile: z.string().trim().min(1).nullable().optional(),
        seasonality: z.array(SeasonalityPointSchema).optional().default([]),
    })
    .nullable()
    .optional();

export type StructureMetrics = NonNullable<
    z.infer<typeof StructureMetricsSchema>
>;

/**
 * Ficha pública del catálogo comercial administrado desde Zona Pro.
 * `.strip()` (comportamiento por defecto de z.object) descarta cualquier campo
 * privado o no autorizado (precios, tarifas, disponibilidad, clientes, comisiones).
 */
export const PublicStructureSchema = z.object({
    id: PositiveIntIdSchema,
    erp_location_id: PositiveIntIdSchema.nullable().optional().default(null),
    erp_structure_id: PositiveIntIdSchema.nullable().optional().default(null),
    slug: z
        .string()
        .trim()
        .min(1)
        .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug inválido"),
    name: z.string().trim().min(1),
    description: z.string().trim().nullable().optional(),
    locality: z.string().trim().min(1),
    address: z.string().trim().nullable().optional(),
    street: z.string().trim().nullable().optional(),
    latitude: z.coerce.number().min(-90).max(90).nullable().optional(),
    longitude: z.coerce.number().min(-180).max(180).nullable().optional(),
    format_type: z.string().trim().min(1),
    format_label: z.string().trim().min(1),
    dimensions: StructureDimensionsSchema,
    orientation: z.string().trim().nullable().optional(),
    traffic_direction: z.string().trim().nullable().optional(),
    is_featured: z.boolean().optional().default(false),
    features: z.array(z.string().trim().min(1)).optional().default([]),
    cover_image: StructureImageSchema.nullable().optional(),
    gallery: z.array(StructureImageSchema).optional().default([]),
    faces: z.array(StructureFaceSchema).optional().default([]),
    metrics: StructureMetricsSchema,
    simulations: z.array(StructureImageSchema).optional().default([]),
    updated_at: z.string().trim().nullable().optional(),
});

export type PublicStructure = z.infer<typeof PublicStructureSchema>;

export const StructureDetailResponseSchema = PublicStructureSchema.extend({
    related_structures: z.array(PublicStructureSchema).optional().default([]),
});

export type StructureDetail = z.infer<typeof StructureDetailResponseSchema>;

export const StructuresFacetFormatSchema = z.object({
    type: z.string().trim().min(1),
    label: z.string().trim().min(1),
    count: z.coerce.number().int().nonnegative().optional().default(0),
});

export const StructuresPaginatedResponseSchema = z.object({
    results: z.array(z.unknown()),
    count: z.coerce.number().int().nonnegative(),
    page: z.coerce.number().int().positive().optional(),
    page_size: z.coerce.number().int().positive().optional(),
    facets: z
        .object({
            localities: z.array(z.string().trim().min(1)).optional(),
            formats: z.array(StructuresFacetFormatSchema).optional(),
        })
        .optional(),
});

export function parsePublicStructure(input: unknown): PublicStructure | null {
    const parsed = PublicStructureSchema.safeParse(input);
    return parsed.success ? parsed.data : null;
}

export function parsePublicStructureList(input: unknown): PublicStructure[] {
    if (!Array.isArray(input)) return [];
    const items: PublicStructure[] = [];
    for (const item of input) {
        const parsed = parsePublicStructure(item);
        if (parsed) items.push(parsed);
    }
    return items;
}
