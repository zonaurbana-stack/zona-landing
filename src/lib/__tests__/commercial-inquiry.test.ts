import { describe, expect, it } from "vitest";
import {
    CommercialInquirySchema,
    buildLandingContactPayload,
    extractFieldErrors,
} from "@/lib/commercial/inquiry-schema";
import { createRateLimiter } from "@/lib/commercial/rate-limit";
import { COMMERCIAL_ADVISOR, buildAdvisorMailto } from "@/lib/commercial/advisor";

const ALLOWED_LANDING_CONTACT_KEYS = new Set([
    "name",
    "email",
    "company",
    "message",
    "phone",
    "origin_path",
    "location_id",
    "structure_id",
    "face_id",
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
]);

describe("commercial inquiry validation & Zona Pro LandingContact payload", () => {
    it("genera un payload 100% compatible con LandingContact (IDs enteros, UTMs planos, sin campos extra)", () => {
        const parsed = CommercialInquirySchema.safeParse({
            name: "Cliente de prueba\u0000",
            company: "Empresa de prueba",
            email: "cliente@example.com",
            phone: "+54 11 5555 0100",
            message: "Me interesa recibir una propuesta comercial.",
            structureInterest: "Autovía 2 Km 204 — Dolores (Monoposte)",
            erpLocationId: "42",
            erpStructureId: "104",
            erpFaceId: "201",
            originPath: "/estructuras/dolores-ruta-2-km-204",
            utmSource: "google",
            utmMedium: "organic",
            utmCampaign: "dolores_verano",
            utmTerm: "publicidad",
            utmContent: "catalogo",
        });

        expect(parsed.success).toBe(true);
        if (!parsed.success) return;

        const payload = buildLandingContactPayload(parsed.data);

        // Ninguna clave fuera del esquema LandingContact (extra="forbid")
        for (const key of Object.keys(payload)) {
            expect(ALLOWED_LANDING_CONTACT_KEYS.has(key)).toBe(true);
        }

        expect(payload.name).toBe("Cliente de prueba");
        expect(payload.company).toBe("Empresa de prueba");
        expect(payload.email).toBe("cliente@example.com");
        expect(payload.phone).toBe("+54 11 5555 0100");
        expect(payload.origin_path).toBe("/estructuras/dolores-ruta-2-km-204");
        expect(payload.location_id).toBe(42);
        expect(payload.structure_id).toBe(104);
        expect(payload.face_id).toBe(201);
        expect(payload.utm_source).toBe("google");
        expect(payload.utm_medium).toBe("organic");
        expect(payload.utm_campaign).toBe("dolores_verano");
        expect(payload.utm_term).toBe("publicidad");
        expect(payload.utm_content).toBe("catalogo");
        expect(payload.message).toContain(
            "Ubicación consultada: Autovía 2 Km 204 — Dolores (Monoposte)"
        );
        expect(payload.message).toContain(
            "Me interesa recibir una propuesta comercial."
        );

        const asRecord = payload as unknown as Record<string, unknown>;
        expect(asRecord.submitted_at).toBeUndefined();
        expect(asRecord.structure_interest).toBeUndefined();
        expect(asRecord.source_page).toBeUndefined();
        expect(asRecord.utm).toBeUndefined();
        expect(asRecord.owner).toBeUndefined();
        expect(asRecord.assignee_id).toBeUndefined();
    });

    it("omite campos opcionales vacíos, prefijos inválidos en IDs y origin_path fuera de /estructuras", () => {
        const parsed = CommercialInquirySchema.safeParse({
            name: "Laura Gómez",
            company: "Marca Demo",
            email: "laura@demo.com.ar",
            phone: "+54 11 4444 5555",
            message: "Queremos consultar por ubicaciones en Dolores.",
            structureInterest: "",
            erpLocationId: "loc_42",
            erpStructureId: "str_104",
            erpFaceId: "-5",
            originPath: "//example.org/phishing",
            utmSource: "",
            utmMedium: "bad<script>",
            utmCampaign: "",
        });

        expect(parsed.success).toBe(true);
        if (!parsed.success) return;

        const payload = buildLandingContactPayload(parsed.data);
        expect("location_id" in payload).toBe(false);
        expect("structure_id" in payload).toBe(false);
        expect("face_id" in payload).toBe(false);
        expect("origin_path" in payload).toBe(false);
        expect("utm_source" in payload).toBe(false);
        expect("utm_medium" in payload).toBe(false);
        expect("utm_campaign" in payload).toBe(false);
    });

    it("respeta el límite máximo de 2000 caracteres en message al incorporar structureInterest", () => {
        const longMessage = "a".repeat(1990);
        const parsed = CommercialInquirySchema.safeParse({
            name: "Laura Gómez",
            company: "Marca Demo",
            email: "laura@demo.com.ar",
            phone: "+54 11 4444 5555",
            message: longMessage,
            structureInterest: "Monoposte Ruta 2 Dolores",
        });

        expect(parsed.success).toBe(true);
        if (!parsed.success) return;

        const payload = buildLandingContactPayload(parsed.data);
        expect(payload.message!.length).toBeLessThanOrEqual(2000);
        expect(payload.message).toMatch(/^Ubicación consultada: Monoposte Ruta 2 Dolores/);
    });

    it("rechaza teléfonos que no cumplen las reglas de LandingContact (7..15 dígitos, máx 32 chars)", () => {
        for (const badPhone of ["---", "123456", "1".repeat(16), "+54 11 abc 1234"]) {
            const parsed = CommercialInquirySchema.safeParse({
                name: "Laura Gómez",
                company: "Marca Demo",
                email: "laura@demo.com.ar",
                phone: badPhone,
                message: "Consulta comercial de prueba válida.",
            });
            expect(parsed.success).toBe(false);
        }
    });

    it("reporta errores claros por campo cuando faltan datos obligatorios", () => {
        const parsed = CommercialInquirySchema.safeParse({
            name: "A",
            company: "",
            email: "correo-invalido",
            phone: "abc",
            message: "corto",
        });

        expect(parsed.success).toBe(false);
        if (!parsed.success) {
            const errors = extractFieldErrors(parsed.error);
            expect(errors.name).toBeDefined();
            expect(errors.company).toBeDefined();
            expect(errors.email).toBeDefined();
            expect(errors.phone).toBeDefined();
            expect(errors.message).toBeDefined();
        }
    });

    it("bloquea solicitudes cuando se excede el límite y vuelve a permitir al vencer la ventana", () => {
        const limiter = createRateLimiter(2, 60_000);
        const t0 = 1_700_000_000_000;

        expect(limiter.check("203.0.113.10", t0).allowed).toBe(true);
        expect(limiter.check("203.0.113.10", t0 + 1000).allowed).toBe(true);
        expect(limiter.check("203.0.113.10", t0 + 2000).allowed).toBe(false);
        expect(limiter.check("203.0.113.10", t0 + 61_000).allowed).toBe(true);
    });

    it("construye el enlace mailto de Matías Vagli correctamente", () => {
        expect(COMMERCIAL_ADVISOR.email).toBe(
            "vaglimatias@zonaurbanapublicidad.com.ar"
        );
        const href = buildAdvisorMailto("Propuesta Dolores");
        expect(href).toContain("mailto:vaglimatias@zonaurbanapublicidad.com.ar");
        expect(href).toContain("subject=Propuesta+Dolores");
    });
});
