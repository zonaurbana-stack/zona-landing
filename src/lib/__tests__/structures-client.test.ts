import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
    fetchPublicStructureSlugs,
    fetchStructureBySlug,
    fetchStructuresCatalog,
} from "@/lib/structures/client";

function makeStructure(id: number, slug: string, locality = "Dolores") {
    return {
        id,
        erp_location_id: id * 10,
        erp_structure_id: id * 100,
        slug,
        name: `Ubicación ${id}`,
        locality,
        format_type: "monoposte",
        format_label: "Monoposte",
        is_featured: id === 1,
        updated_at: "2026-12-16T18:00:00Z",
    };
}

describe("structures client (Zona Pro server pagination & error handling)", () => {
    const originalEnv = process.env.ZONA_PROS_API_URL;

    beforeEach(() => {
        process.env.ZONA_PROS_API_URL = "https://zona-pros.example.org";
    });

    afterEach(() => {
        vi.restoreAllMocks();
        if (originalEnv === undefined) {
            delete process.env.ZONA_PROS_API_URL;
        } else {
            process.env.ZONA_PROS_API_URL = originalEnv;
        }
    });

    it("envía filtros combinados y página a Zona Pro y consume count, results y facets globales", async () => {
        const fetchMock = vi.fn().mockResolvedValue(
            new Response(
                JSON.stringify({
                    count: 25,
                    page: 2,
                    page_size: 12,
                    results: [makeStructure(13, "dolores-13"), makeStructure(14, "dolores-14")],
                    facets: {
                        localities: ["Dolores", "Ezeiza"],
                        formats: [{ type: "monoposte", label: "Monoposte", count: 25 }],
                    },
                }),
                { status: 200, headers: { "Content-Type": "application/json" } }
            )
        );
        vi.stubGlobal("fetch", fetchMock);

        const result = await fetchStructuresCatalog({
            page: 2,
            pageSize: 12,
            q: "ruta 2",
            locality: "Dolores",
            format: "monoposte",
        });

        expect(fetchMock).toHaveBeenCalledTimes(1);
        const calledUrl = String(fetchMock.mock.calls[0][0]);
        expect(calledUrl).toContain("https://zona-pros.example.org/api/v1/public/structures/?");
        expect(calledUrl).toContain("page=2");
        expect(calledUrl).toContain("page_size=12");
        expect(calledUrl).toContain("q=ruta+2");
        expect(calledUrl).toContain("locality=Dolores");
        expect(calledUrl).toContain("format=monoposte");

        expect(result.status).toBe("ok");
        expect(result.count).toBe(25);
        expect(result.page).toBe(2);
        expect(result.totalPages).toBe(3);
        expect(result.structures).toHaveLength(2);
        expect(result.facets.localities).toEqual(["Dolores", "Ezeiza"]);
        expect(result.facets.formats[0].count).toBe(25);
    });

    it("maneja fichas inexistentes o despublicadas (404) y errores de conexión sin simular datos", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue(new Response(null, { status: 404 }))
        );
        const notFound = await fetchStructureBySlug("ficha-inexistente");
        expect(notFound.status).toBe("not_found");
        expect(notFound.structure).toBeNull();

        vi.stubGlobal(
            "fetch",
            vi.fn().mockRejectedValue(new Error("ECONNREFUSED"))
        );
        const networkError = await fetchStructuresCatalog({ page: 1 });
        expect(networkError.status).toBe("error");
        expect(networkError.structures).toEqual([]);
        expect(networkError.count).toBe(0);
    });

    it("devuelve estado unconfigured si falta ZONA_PROS_API_URL", async () => {
        delete process.env.ZONA_PROS_API_URL;
        const result = await fetchStructuresCatalog();
        expect(result.status).toBe("unconfigured");
        expect(result.structures).toEqual([]);
    });

    it("recorre múltiples páginas de forma controlada para el sitemap", async () => {
        const fetchMock = vi
            .fn()
            .mockResolvedValueOnce(
                new Response(
                    JSON.stringify({
                        count: 50,
                        page: 1,
                        page_size: 48,
                        results: [makeStructure(1, "dolores-1"), makeStructure(2, "dolores-2")],
                    }),
                    { status: 200 }
                )
            )
            .mockResolvedValueOnce(
                new Response(
                    JSON.stringify({
                        count: 50,
                        page: 2,
                        page_size: 48,
                        results: [makeStructure(3, "dolores-3")],
                    }),
                    { status: 200 }
                )
            );
        vi.stubGlobal("fetch", fetchMock);

        const slugs = await fetchPublicStructureSlugs();
        expect(fetchMock).toHaveBeenCalledTimes(2);
        expect(String(fetchMock.mock.calls[0][0])).toContain("page=1&page_size=48");
        expect(String(fetchMock.mock.calls[1][0])).toContain("page=2&page_size=48");
        expect(slugs.map((s) => s.slug)).toEqual(["dolores-1", "dolores-2", "dolores-3"]);
    });
});
