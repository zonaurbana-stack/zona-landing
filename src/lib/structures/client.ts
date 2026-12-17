import {
    PublicStructure,
    StructureDetail,
    StructureDetailResponseSchema,
    StructuresPaginatedResponseSchema,
    parsePublicStructure,
    parsePublicStructureList,
} from "./schemas";
import {
    DEFAULT_PAGE_SIZE,
    MAX_PAGE_SIZE,
    buildBackendCatalogQueryParams,
    clampPageSize,
    computeTotalPages,
    type BackendCatalogQueryInput,
    type CatalogFacets,
} from "./filters";

export type CatalogFetchStatus = "ok" | "unconfigured" | "unavailable" | "error";

export interface StructuresCatalogResult {
    status: CatalogFetchStatus;
    structures: PublicStructure[];
    count: number;
    page: number;
    pageSize: number;
    totalPages: number;
    facets: CatalogFacets;
    errorMessage?: string;
}

export interface StructureDetailResult {
    status: "ok" | "not_found" | "unavailable" | "error";
    structure: StructureDetail | null;
    related: PublicStructure[];
}

const EMPTY_FACETS: CatalogFacets = { localities: [], formats: [] };
const MAX_SITEMAP_PAGES = 50;

function getZonaProsBaseUrl(): string | null {
    const raw = process.env.ZONA_PROS_API_URL?.trim();
    if (!raw) return null;
    return raw.replace(/\/$/, "");
}

function emptyCatalogResult(
    status: CatalogFetchStatus,
    page: number,
    pageSize: number,
    errorMessage?: string
): StructuresCatalogResult {
    return {
        status,
        structures: [],
        count: 0,
        page,
        pageSize,
        totalPages: 1,
        facets: EMPTY_FACETS,
        errorMessage,
    };
}

/**
 * Trae una página del catálogo comercial público desde Zona Pro
 * (`GET /api/v1/public/structures/`) aplicando paginación y filtros del lado del servidor.
 *
 * Nunca inventa inventario ni pagina localmente un subconjunto parcial.
 */
export async function fetchStructuresCatalog(
    query: BackendCatalogQueryInput = {}
): Promise<StructuresCatalogResult> {
    const requestedPage =
        query.page && Number.isFinite(query.page) && query.page > 0
            ? Math.trunc(query.page)
            : 1;
    const requestedPageSize = clampPageSize(query.pageSize ?? DEFAULT_PAGE_SIZE);

    const baseUrl = getZonaProsBaseUrl();
    if (!baseUrl) {
        return emptyCatalogResult(
            "unconfigured",
            requestedPage,
            requestedPageSize,
            "La conexión con el catálogo comercial todavía no está configurada."
        );
    }

    const params = buildBackendCatalogQueryParams({
        ...query,
        page: requestedPage,
        pageSize: requestedPageSize,
    });

    try {
        const res = await fetch(
            `${baseUrl}/api/v1/public/structures/?${params.toString()}`,
            {
                next: { revalidate: 300 },
            }
        );

        if (res.status === 404 || res.status === 501) {
            return emptyCatalogResult(
                "unavailable",
                requestedPage,
                requestedPageSize,
                "El catálogo comercial de estructuras todavía se está preparando en Zona Pro."
            );
        }

        if (!res.ok) {
            return emptyCatalogResult(
                "error",
                requestedPage,
                requestedPageSize,
                "No pudimos cargar el catálogo en este momento. Intentá nuevamente en unos minutos."
            );
        }

        const raw: unknown = await res.json();
        const paginated = StructuresPaginatedResponseSchema.safeParse(raw);
        if (!paginated.success) {
            return emptyCatalogResult(
                "error",
                requestedPage,
                requestedPageSize,
                "La respuesta del catálogo no tiene un formato válido."
            );
        }

        const structures = parsePublicStructureList(paginated.data.results);
        const count = paginated.data.count;
        const page = paginated.data.page ?? requestedPage;
        const pageSize = clampPageSize(
            paginated.data.page_size ?? requestedPageSize
        );
        const totalPages = computeTotalPages(count, pageSize);

        const facets: CatalogFacets = {
            localities: paginated.data.facets?.localities ?? [],
            formats:
                paginated.data.facets?.formats?.map((f) => ({
                    type: f.type,
                    label: f.label,
                    count: f.count ?? 0,
                })) ?? [],
        };

        return {
            status: "ok",
            structures,
            count,
            page,
            pageSize,
            totalPages,
            facets,
        };
    } catch {
        return emptyCatalogResult(
            "error",
            requestedPage,
            requestedPageSize,
            "No fue posible conectar con el catálogo comercial. Probá nuevamente más tarde."
        );
    }
}

/**
 * Trae una ficha comercial pública por slug desde Zona Pro
 * (`GET /api/v1/public/structures/{slug}/`).
 */
export async function fetchStructureBySlug(
    slug: string
): Promise<StructureDetailResult> {
    const cleanSlug = slug.trim().toLowerCase();
    if (!cleanSlug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cleanSlug)) {
        return { status: "not_found", structure: null, related: [] };
    }

    const baseUrl = getZonaProsBaseUrl();
    if (!baseUrl) {
        return { status: "unavailable", structure: null, related: [] };
    }

    try {
        const res = await fetch(
            `${baseUrl}/api/v1/public/structures/${encodeURIComponent(cleanSlug)}/`,
            { next: { revalidate: 300 } }
        );

        if (res.status === 404) {
            return { status: "not_found", structure: null, related: [] };
        }

        if (!res.ok) {
            return { status: "error", structure: null, related: [] };
        }

        const raw: unknown = await res.json();
        const detailParsed = StructureDetailResponseSchema.safeParse(raw);
        if (!detailParsed.success) {
            const fallbackBase = parsePublicStructure(raw);
            if (!fallbackBase) {
                return { status: "error", structure: null, related: [] };
            }
            return {
                status: "ok",
                structure: { ...fallbackBase, related_structures: [] },
                related: [],
            };
        }

        const structure = detailParsed.data;
        let related = structure.related_structures.filter(
            (item) => item.slug !== structure.slug
        );

        // Si el backend no envió relacionadas, pedimos una pequeña muestra filtrada por localidad.
        if (related.length === 0) {
            const sameLocality = await fetchStructuresCatalog({
                locality: structure.locality,
                page: 1,
                pageSize: 4,
            });
            if (sameLocality.status === "ok") {
                related = sameLocality.structures
                    .filter((item) => item.slug !== structure.slug)
                    .slice(0, 3);
            }
        }

        return { status: "ok", structure, related };
    } catch {
        return { status: "error", structure: null, related: [] };
    }
}

/**
 * Recorre la paginación del catálogo público de forma controlada para construir
 * el sitemap con todas las fichas publicadas.
 */
export async function fetchPublicStructureSlugs(
    maxPages = MAX_SITEMAP_PAGES
): Promise<Array<{ slug: string; updated_at?: string | null }>> {
    const seen = new Set<string>();
    const items: Array<{ slug: string; updated_at?: string | null }> = [];
    const safeMaxPages = Math.max(1, Math.min(maxPages, MAX_SITEMAP_PAGES));

    for (let page = 1; page <= safeMaxPages; page += 1) {
        const catalog = await fetchStructuresCatalog({
            page,
            pageSize: MAX_PAGE_SIZE,
        });

        if (catalog.status !== "ok" || catalog.structures.length === 0) {
            break;
        }

        for (const item of catalog.structures) {
            if (!seen.has(item.slug)) {
                seen.add(item.slug);
                items.push({
                    slug: item.slug,
                    updated_at: item.updated_at,
                });
            }
        }

        if (page >= catalog.totalPages || items.length >= catalog.count) {
            break;
        }
    }

    return items;
}
