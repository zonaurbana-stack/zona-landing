"use server";

import { headers } from "next/headers";
import { HONEYPOT_FIELD } from "@/components/ui/HoneypotField";
import {
    CommercialInquirySchema,
    buildLandingContactPayload,
    extractFieldErrors,
    type CommercialInquiryState,
} from "@/lib/commercial/inquiry-schema";
import { commercialInquiryRateLimiter } from "@/lib/commercial/rate-limit";

function readString(formData: FormData, key: string): string {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
}

async function resolveClientIp(): Promise<string> {
    const hdrs = await headers();
    const forwarded = hdrs.get("x-forwarded-for");
    if (forwarded) {
        return forwarded.split(",")[0]?.trim() || "unknown";
    }
    return hdrs.get("x-real-ip")?.trim() || "unknown";
}

export async function submitCommercialInquiry(
    _prevState: CommercialInquiryState,
    formData: FormData
): Promise<CommercialInquiryState> {
    // Antispam: honeypot invisible. Respondemos éxito silencioso al bot sin tocar Zona Pro.
    if (readString(formData, HONEYPOT_FIELD).trim() !== "") {
        return {
            status: "success",
            message:
                "Recibimos tu consulta. Matías Vagli se pondrá en contacto a la brevedad.",
        };
    }

    const clientIp = await resolveClientIp();
    const rate = commercialInquiryRateLimiter.check(clientIp);
    if (!rate.allowed) {
        return {
            status: "error",
            message:
                "Recibimos varias consultas en poco tiempo desde tu conexión. Esperá unos minutos o escribinos directamente por correo.",
        };
    }

    const parsed = CommercialInquirySchema.safeParse({
        name: readString(formData, "name"),
        company: readString(formData, "company"),
        email: readString(formData, "email"),
        phone: readString(formData, "phone"),
        message: readString(formData, "message"),
        structureInterest: readString(formData, "structureInterest"),
        erpLocationId: readString(formData, "erpLocationId"),
        erpStructureId: readString(formData, "erpStructureId"),
        erpFaceId: readString(formData, "erpFaceId"),
        originPath: readString(formData, "originPath"),
        utmSource: readString(formData, "utmSource"),
        utmMedium: readString(formData, "utmMedium"),
        utmCampaign: readString(formData, "utmCampaign"),
        utmTerm: readString(formData, "utmTerm"),
        utmContent: readString(formData, "utmContent"),
    });

    if (!parsed.success) {
        return {
            status: "error",
            message: "Revisá los campos marcados antes de enviar.",
            fieldErrors: extractFieldErrors(parsed.error),
        };
    }

    const apiUrl = process.env.ZONA_PROS_API_URL?.trim();
    const landingKey = process.env.ZONA_LANDING_KEY?.trim();

    // Nunca simular éxito si Zona Pro todavía no está configurado en el servidor.
    if (!apiUrl || !landingKey) {
        console.error(
            "Integración comercial no configurada: faltan ZONA_PROS_API_URL o ZONA_LANDING_KEY."
        );
        return {
            status: "error",
            message:
                "El formulario comercial todavía no está conectado al sistema. Podés escribirle directamente a Matías Vagli por correo.",
        };
    }

    const payload = buildLandingContactPayload(parsed.data);

    try {
        const targetUrl = `${apiUrl.replace(/\/$/, "")}/api/v1/inbound/landing`;
        const res = await fetch(targetUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-Zona-Landing-Key": landingKey,
            },
            body: JSON.stringify(payload),
        });

        if (res.status === 201) {
            return {
                status: "success",
                message:
                    "¡Consulta enviada! Matías Vagli recibió tu solicitud y se pondrá en contacto a la brevedad con una propuesta a medida.",
            };
        }

        if (res.status === 429) {
            return {
                status: "error",
                message:
                    "Estamos recibiendo muchas consultas en este momento. Probá de nuevo en unos minutos o escribinos directamente por correo.",
            };
        }

        if (res.status === 400 || res.status === 422) {
            return {
                status: "error",
                message:
                    "Algunos datos no pasaron la validación del sistema. Revisá el correo, el teléfono y los campos ingresados.",
            };
        }

        console.error("Commercial inquiry backend error:", res.status);
        return {
            status: "error",
            message:
                "No pudimos registrar tu consulta en este momento. Intentá nuevamente o escribinos por correo.",
        };
    } catch (error) {
        console.error("Commercial inquiry network error:", error);
        return {
            status: "error",
            message:
                "Ocurrió un error de conexión al enviar tu consulta. Probá nuevamente o escribinos por correo.",
        };
    }
}
