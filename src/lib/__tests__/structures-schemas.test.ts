import { describe, expect, it } from "vitest";
import {
    parsePublicStructure,
    parsePublicStructureList,
} from "@/lib/structures/schemas";
import {
    formatDimensions,
    getStructureGallery,
    hasRealMetrics,
} from "@/lib/structures/helpers";

describe("structures schemas (Zona Pro commercial catalog)", () => {
    it("valida una ficha comercial con IDs numéricos reales y elimina campos privados o de disponibilidad", () => {
        const raw = {
            id: 101,
            erp_location_id: 42,
            erp_structure_id: 104,
            slug: "dolores-ruta-2-km-204",
            name: "Autovía 2 Km 204 — Acceso Norte Dolores",
            locality: "Dolores",
            address: "Autovía 2 Km 204",
            latitude: "-36.266209",
            longitude: "-57.706403",
            format_type: "monoposte",
            format_label: "Monoposte",
            dimensions: { width_m: 12, height_m: 4 },
            is_featured: true,
            features: ["Iluminación LED", "Alto tránsito"],
            cover_image: {
                url: "https://cdn.example.com/dolores.jpg",
                alt: "Vista frontal",
                is_illustrative: true,
            },
            faces: [
                {
                    id: 301,
                    erp_face_id: 201,
                    label: "Cara A",
                    orientation: "Norte",
                    availability_status: "occupied",
                    images: [
                        {
                            url: "https://cdn.example.com/dolores-a.jpg",
                            alt: "Cara A",
                        },
                    ],
                },
            ],
            // Campos privados o contractuales que nunca deben sobrevivir al parseo
            availability_status: "occupied",
            internal_rate: 950000,
            current_client: "Cliente Confidencial S.A.",
            commission_pct: 12,
        };

        const parsed = parsePublicStructure(raw);
        expect(parsed).not.toBeNull();
        expect(parsed?.id).toBe(101);
        expect(parsed?.erp_location_id).toBe(42);
        expect(parsed?.erp_structure_id).toBe(104);
        expect(parsed?.is_featured).toBe(true);
        expect(parsed?.cover_image?.is_illustrative).toBe(true);
        expect(parsed?.faces[0].id).toBe(301);
        expect(parsed?.faces[0].erp_face_id).toBe(201);
        expect(parsed?.latitude).toBeCloseTo(-36.266209);
        expect(formatDimensions(parsed?.dimensions)).toBe("12m x 4m");
        expect(hasRealMetrics(parsed!)).toBe(false);
        expect(getStructureGallery(parsed!)).toHaveLength(2);

        const asRecord = parsed as unknown as Record<string, unknown>;
        expect(asRecord.availability_status).toBeUndefined();
        expect(asRecord.internal_rate).toBeUndefined();
        expect(asRecord.current_client).toBeUndefined();
        expect(asRecord.commission_pct).toBeUndefined();
    });

    it("rechaza prefijos heredados en IDs, slugs inválidos y URLs inseguras", () => {
        const list = parsePublicStructureList([
            {
                id: "str_104",
                slug: "prefijo-invalido",
                name: "Test Prefijo",
                locality: "Dolores",
                format_type: "monoposte",
                format_label: "Monoposte",
            },
            {
                id: 1,
                slug: "INVALIDO CON ESPACIOS",
                name: "Test Slug",
                locality: "Ezeiza",
                format_type: "refugio",
                format_label: "Refugio",
            },
            {
                id: 2,
                slug: "ezeiza-centro",
                name: "Ezeiza Centro",
                locality: "Ezeiza",
                format_type: "refugio",
                format_label: "Refugio",
                cover_image: { url: "javascript:alert(1)", alt: "xss" },
            },
            {
                id: 3,
                slug: "canning-ruta-58",
                name: "Canning Ruta 58",
                locality: "Canning",
                format_type: "pantalla_led",
                format_label: "Pantalla LED",
            },
        ]);

        expect(list).toHaveLength(1);
        expect(list[0].id).toBe(3);
        expect(list[0].slug).toBe("canning-ruta-58");
        expect(list[0].erp_location_id).toBeNull();
        expect(list[0].erp_structure_id).toBeNull();
    });

    it("detecta cuando existen métricas reales para mostrar la sección de audiencia", () => {
        const parsed = parsePublicStructure({
            id: 10,
            slug: "dolores-acceso-sur",
            name: "Acceso Sur Dolores",
            locality: "Dolores",
            format_type: "monoposte",
            format_label: "Monoposte",
            metrics: {
                monthly_traffic: 420000,
            },
        });

        expect(parsed).not.toBeNull();
        expect(hasRealMetrics(parsed!)).toBe(true);
    });
});
