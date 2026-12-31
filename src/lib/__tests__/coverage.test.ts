import { afterEach, expect, it, vi } from "vitest";
import { countLocalities, coverageLabels, getCoveragePoints } from "@/lib/coverage";

afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
});

it("conserva los puntos y aprovecha los datos disponibles cuando falta parte de la dirección", async () => {
    const coordinates = { latitude: "-35", longitude: "-58" };
    vi.stubEnv("SISTEMA_ZONA_API_URL", "https://sistema-zona.example.org");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json([
        { id: 1, locality: null, street: "Ruta Provincial 36", ...coordinates },
        { id: 2, locality: "Partido de La Plata", street: null, ...coordinates },
        { id: 3, locality: "  ", street: null, ...coordinates },
    ])));

    const points = await getCoveragePoints();

    expect(points.map(({ id, pos }) => ({ id, pos }))).toEqual([
        { id: 1, pos: [-35, -58] },
        { id: 2, pos: [-35, -58] },
        { id: 3, pos: [-35, -58] },
    ]);
    expect(coverageLabels(points)).toEqual(["La Plata", "Ruta 36"]);
    expect(countLocalities(points)).toBe(1);
});
