export interface CatalogFilters {
    q: string;
    locality: string;
    format: string;
    page: number;
    view: "grid" | "map";
}

export interface FormatFacet {
    type: string;
    label: string;
    count: number;
}

export interface CatalogFacets {
    localities: string[];
    formats: FormatFacet[];
}

export const DEFAULT_PAGE_SIZE = 12;
export const MAX_PAGE_SIZE = 48;
export const MAP_PAGE_SIZE = 48;

export function clampPageSize(pageSize?: number): number {
    if (!pageSize || !Number.isFinite(pageSize)) return DEFAULT_PAGE_SIZE;
    return Math.min(MAX_PAGE_SIZE, Math.max(1, Math.trunc(pageSize)));
}

export function parseCatalogSearchParams(
    raw: Record<string, string | string[] | undefined>
): CatalogFilters {
    const getFirst = (key: string) => {
        const value = raw[key];
        return Array.isArray(value) ? value[0] ?? "" : value ?? "";
    };

    const rawPage = Number.parseInt(getFirst("page"), 10);
    const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;

    const rawView = getFirst("view").trim().toLowerCase();
    const view: "grid" | "map" = rawView === "map" ? "map" : "grid";

    return {
        q: getFirst("q").trim(),
        locality: getFirst("locality").trim(),
        format: getFirst("format").trim(),
        page,
        view,
    };
}

export function buildCatalogQueryString(
    filters: Partial<CatalogFilters>
): string {
    const params = new URLSearchParams();
    if (filters.q?.trim()) params.set("q", filters.q.trim());
    if (filters.locality?.trim()) params.set("locality", filters.locality.trim());
    if (filters.format?.trim()) params.set("format", filters.format.trim());
    if (filters.view === "map") params.set("view", "map");
    if (filters.page && filters.page > 1) params.set("page", String(filters.page));
    return params.toString();
}

export interface BackendCatalogQueryInput {
    q?: string;
    locality?: string;
    format?: string;
    page?: number;
    pageSize?: number;
}

export function buildBackendCatalogQueryParams(
    input: BackendCatalogQueryInput
): URLSearchParams {
    const params = new URLSearchParams();
    const page =
        input.page && Number.isFinite(input.page) && input.page > 0
            ? Math.trunc(input.page)
            : 1;
    const pageSize = clampPageSize(input.pageSize);

    params.set("page", String(page));
    params.set("page_size", String(pageSize));
    if (input.q?.trim()) params.set("q", input.q.trim());
    if (input.locality?.trim()) params.set("locality", input.locality.trim());
    if (input.format?.trim()) params.set("format", input.format.trim());

    return params;
}

export function hasActiveFilters(
    filters: Pick<CatalogFilters, "q" | "locality" | "format">
): boolean {
    return Boolean(filters.q || filters.locality || filters.format);
}

export function computeTotalPages(count: number, pageSize: number): number {
    const safePageSize = clampPageSize(pageSize);
    if (count <= 0) return 1;
    return Math.max(1, Math.ceil(count / safePageSize));
}
