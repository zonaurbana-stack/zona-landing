import { z } from "zod";

const CONTROL_CHARS_RE = /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g;
const PHONE_PATTERN = /^\+?[0-9 ()-]+$/;
const ORIGIN_PATH_PATTERN = /^\/estructuras(\/[a-z0-9_-]+)?\/?$/;
const CAMPAIGN_VALUE_PATTERN = /^[\p{L}\p{N} ._+~-]+$/u;
const MAX_PG_INT32 = 2_147_483_647;
const MAX_MESSAGE_LENGTH = 2000;

export function stripControlChars(value: string): string {
    return value.replace(CONTROL_CHARS_RE, "");
}

function countDigits(value: string): number {
    let count = 0;
    for (const ch of value) {
        if (ch >= "0" && ch <= "9") count += 1;
    }
    return count;
}

const optionalPositiveIntId = z
    .union([z.number(), z.string(), z.null(), z.undefined()])
    .optional()
    .transform((val): number | null => {
        if (val === null || val === undefined) return null;
        if (typeof val === "number") {
            return Number.isInteger(val) && val > 0 && val <= MAX_PG_INT32
                ? val
                : null;
        }
        const trimmed = val.trim();
        if (!trimmed || !/^\d+$/.test(trimmed)) return null;
        const parsed = Number.parseInt(trimmed, 10);
        return Number.isInteger(parsed) && parsed > 0 && parsed <= MAX_PG_INT32
            ? parsed
            : null;
    });

const optionalOriginPath = z
    .string()
    .optional()
    .transform((val): string | null => {
        if (!val) return null;
        const cleaned = val.trim().split(/[?#]/)[0] ?? "";
        if (
            cleaned.length === 0 ||
            cleaned.length > 200 ||
            !ORIGIN_PATH_PATTERN.test(cleaned)
        ) {
            return null;
        }
        return cleaned;
    });

const optionalCampaignValue = z
    .string()
    .optional()
    .transform((val): string | null => {
        if (!val) return null;
        const cleaned = stripControlChars(val).trim();
        if (
            cleaned.length === 0 ||
            cleaned.length > 120 ||
            !CAMPAIGN_VALUE_PATTERN.test(cleaned)
        ) {
            return null;
        }
        return cleaned;
    });

const optionalStructureInterest = z
    .string()
    .optional()
    .transform((val) => {
        if (!val) return null;
        const cleaned = stripControlChars(val).trim();
        return cleaned.length > 0 ? cleaned.slice(0, 240) : null;
    });

export const CommercialInquirySchema = z.object({
    name: z
        .string()
        .transform((val) => stripControlChars(val).trim())
        .pipe(
            z
                .string()
                .min(2, "Ingresá tu nombre y apellido.")
                .max(255, "El nombre es demasiado largo.")
        ),
    company: z
        .string()
        .transform((val) => stripControlChars(val).trim())
        .pipe(
            z
                .string()
                .min(2, "Ingresá el nombre de tu empresa.")
                .max(255, "El nombre de la empresa es demasiado largo.")
        ),
    email: z
        .string()
        .trim()
        .email("Ingresá un correo electrónico válido.")
        .max(255, "El correo es demasiado largo."),
    phone: z
        .string()
        .trim()
        .max(32, "El teléfono no puede superar los 32 caracteres.")
        .refine(
            (val) => val.length === 0 || PHONE_PATTERN.test(val),
            "Usá solo números, espacios, +, - o paréntesis."
        )
        .refine(
            (val) => {
                if (val.length === 0) return false;
                const digits = countDigits(val);
                return digits >= 7 && digits <= 15;
            },
            "Ingresá un teléfono o WhatsApp válido (entre 7 y 15 dígitos)."
        ),
    message: z
        .string()
        .transform((val) => stripControlChars(val).trim())
        .pipe(
            z
                .string()
                .min(
                    10,
                    "Contanos brevemente qué campaña o fechas tenés en mente (mín. 10 caracteres)."
                )
                .max(
                    MAX_MESSAGE_LENGTH,
                    `El mensaje no puede superar los ${MAX_MESSAGE_LENGTH} caracteres.`
                )
        ),
    structureInterest: optionalStructureInterest,
    erpLocationId: optionalPositiveIntId,
    erpStructureId: optionalPositiveIntId,
    erpFaceId: optionalPositiveIntId,
    originPath: optionalOriginPath,
    utmSource: optionalCampaignValue,
    utmMedium: optionalCampaignValue,
    utmCampaign: optionalCampaignValue,
    utmTerm: optionalCampaignValue,
    utmContent: optionalCampaignValue,
});

export type CommercialInquiryInput = z.input<typeof CommercialInquirySchema>;
export type CommercialInquiryData = z.output<typeof CommercialInquirySchema>;

/**
 * Payload exacto aceptado por `POST /api/v1/inbound/landing` en Zona Pro
 * (`zona_pros/api/landing_contact.py`, modelo `LandingContact` con `extra="forbid"`).
 */
export interface LandingContactPayload {
    name: string;
    email: string;
    company?: string;
    message?: string;
    phone?: string;
    origin_path?: string;
    location_id?: number;
    structure_id?: number;
    face_id?: number;
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_term?: string;
    utm_content?: string;
}

/**
 * Construye el JSON compatible con `LandingContact` de Zona Pro:
 * - Incorpora el nombre comercial de la ubicación en `message` (sin superar 2000 chars).
 * - Envía `location_id`, `structure_id` y `face_id` solo cuando existen IDs reales del ERP.
 * - Omite todos los campos opcionales vacíos.
 * - Nunca agrega campos extra (`submitted_at`, `structure_interest`, `source_page`, `utm`, `owner`, `assignee_id`).
 */
export function buildLandingContactPayload(
    data: CommercialInquiryData
): LandingContactPayload {
    let composedMessage = data.message;
    if (data.structureInterest) {
        const prefix = `Ubicación consultada: ${data.structureInterest}\n\n`;
        if (!composedMessage.startsWith(prefix)) {
            const available = MAX_MESSAGE_LENGTH - prefix.length;
            composedMessage =
                available > 0
                    ? `${prefix}${composedMessage.slice(0, available)}`
                    : composedMessage.slice(0, MAX_MESSAGE_LENGTH);
        }
    }
    composedMessage = composedMessage.slice(0, MAX_MESSAGE_LENGTH);

    const payload: LandingContactPayload = {
        name: data.name,
        email: data.email,
    };

    if (data.company) payload.company = data.company;
    if (composedMessage) payload.message = composedMessage;
    if (data.phone) payload.phone = data.phone;
    if (data.originPath) payload.origin_path = data.originPath;
    if (data.erpLocationId !== null) payload.location_id = data.erpLocationId;
    if (data.erpStructureId !== null) payload.structure_id = data.erpStructureId;
    if (data.erpFaceId !== null) payload.face_id = data.erpFaceId;
    if (data.utmSource) payload.utm_source = data.utmSource;
    if (data.utmMedium) payload.utm_medium = data.utmMedium;
    if (data.utmCampaign) payload.utm_campaign = data.utmCampaign;
    if (data.utmTerm) payload.utm_term = data.utmTerm;
    if (data.utmContent) payload.utm_content = data.utmContent;

    return payload;
}

export interface CommercialInquiryFieldErrors {
    name?: string;
    company?: string;
    email?: string;
    phone?: string;
    message?: string;
    structureInterest?: string;
}

export interface CommercialInquiryState {
    status: "idle" | "success" | "error";
    message: string;
    fieldErrors?: CommercialInquiryFieldErrors;
}

export function extractFieldErrors(
    error: z.ZodError
): CommercialInquiryFieldErrors {
    const fieldErrors: CommercialInquiryFieldErrors = {};
    for (const issue of error.issues) {
        const key = issue.path[0];
        if (
            typeof key === "string" &&
            !fieldErrors[key as keyof CommercialInquiryFieldErrors]
        ) {
            fieldErrors[key as keyof CommercialInquiryFieldErrors] = issue.message;
        }
    }
    return fieldErrors;
}
