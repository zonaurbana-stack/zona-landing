import { describe, expect, it } from "vitest";
import {
    DEFAULT_PAGE_SIZE,
    MAX_PAGE_SIZE,
    buildBackendCatalogQueryParams,
    buildCatalogQueryString,
    clampPageSize,
    computeTotalPages,
    hasActiveFilters,
    parseCatalogSearchParams,
} from "@/lib/structures/filters";

describe("structures filters & server pagination helpers", () => {
    it("parsea y serializa searchParams de URL de manera segura sin filtros de disponibilidad", () => {
        const parsed = parseCatalogSearchParams({
            q: "  ruta 2 ",
            locality: "Dolores",
            format: "monoposte",
            availability: "available",
            page: "-3",
            view: "map",
        });

        expect(parsed).toEqual({
            q: "ruta 2",
            locality: "Dolores",
            format: "monoposte",
            page: 1,
            view: "map",
        });
        expect(hasActiveFilters(parsed)).toBe(true);

        const qs = buildCatalogQueryString(parsed);
        expect(qs).toContain("q=ruta+2");
        expect(qs).toContain("locality=Dolores");
        expect(qs).toContain("format=monoposte");
        expect(qs).toContain("view=map");
        expect(qs).not.toContain("page=");
        expect(qs).not.toContain("availability=");
    });

    it("arma los query params de backend con page_size acotado entre 1 y 48", () => {
        expect(clampPageSize(undefined)).toBe(DEFAULT_PAGE_SIZE);
        expect(clampPageSize(999)).toBe(MAX_PAGE_SIZE);
        expect(clampPageSize(0)).toBe(DEFAULT_PAGE_SIZE);
        expect(clampPageSize(-10)).toBe(1);

        const params = buildBackendCatalogQueryParams({
            q: "dolores",
            locality: "Dolores",
            format: "monoposte",
            page: 2,
            pageSize: 100,
        });

        expect(params.get("page")).toBe("2");
        expect(params.get("page_size")).toBe("48");
        expect(params.get("q")).toBe("dolores");
        expect(params.get("locality")).toBe("Dolores");
        expect(params.get("format")).toBe("monoposte");
        expect(params.get("availability")).toBeNull();
    });

    it("calcula el total de páginas correctamente", () => {
        expect(computeTotalPages(0, 12)).toBe(1);
        expect(computeTotalPages(12, 12)).toBe(1);
        expect(computeTotalPages(13, 12)).toBe(2);
        expect(computeTotalPages(50, 48)).toBe(2);
    });
});
