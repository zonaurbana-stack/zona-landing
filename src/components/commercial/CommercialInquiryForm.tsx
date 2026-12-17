"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Send, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { HoneypotField } from "@/components/ui/HoneypotField";
import { submitCommercialInquiry } from "@/lib/commercial/actions";
import {
    CommercialInquirySchema,
    extractFieldErrors,
    type CommercialInquiryFieldErrors,
    type CommercialInquiryState,
} from "@/lib/commercial/inquiry-schema";
import { COMMERCIAL_ADVISOR, buildAdvisorMailto } from "@/lib/commercial/advisor";
import { trackEvent } from "@/lib/analytics";

export interface CommercialInquiryContext {
    structureInterest?: string;
    /** ID numérico real de la ubicación en Sistema Zona (si está vinculada). */
    erpLocationId?: number | null;
    /** ID numérico real de la estructura en Sistema Zona (si está vinculada). */
    erpStructureId?: number | null;
    /** ID numérico real de la cara en Sistema Zona (si está vinculada). */
    erpFaceId?: number | null;
    /** Ruta relativa del catálogo o ficha (/estructuras o /estructuras/{slug}). */
    originPath?: string;
}

interface CommercialInquiryFormProps {
    context?: CommercialInquiryContext;
    title?: string;
    subtitle?: string;
}

const initialState: CommercialInquiryState = {
    status: "idle",
    message: "",
};

export function CommercialInquiryForm({
    context,
    title = "Consultar por esta ubicación",
    subtitle = "Completá tus datos y te enviamos una propuesta comercial pensada para los objetivos de tu campaña.",
}: CommercialInquiryFormProps) {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const formRef = useRef<HTMLFormElement>(null);

    const [state, formAction, isPending] = useActionState(
        submitCommercialInquiry,
        initialState
    );
    const [clientErrors, setClientErrors] = useState<CommercialInquiryFieldErrors>({});
    const [userOverride, setUserOverride] = useState<{
        contextKey: string;
        value: string;
    } | null>(null);

    const resolvedOriginPath = context?.originPath || pathname;
    const contextKey = `${resolvedOriginPath}:${context?.erpStructureId ?? ""}:${context?.erpFaceId ?? ""}:${context?.structureInterest ?? ""}`;
    const structureInterest =
        userOverride && userOverride.contextKey === contextKey
            ? userOverride.value
            : context?.structureInterest ?? "";

    useEffect(() => {
        if (state.status === "success") {
            trackEvent("generate_lead", {
                form: "propuesta_comercial",
                origin_path: resolvedOriginPath,
            });
            formRef.current?.reset();
        }
    }, [state.status, resolvedOriginPath]);

    const mergedErrors: CommercialInquiryFieldErrors = {
        ...state.fieldErrors,
        ...clientErrors,
    };

    const utmSource = searchParams.get("utm_source") ?? "";
    const utmMedium = searchParams.get("utm_medium") ?? "";
    const utmCampaign = searchParams.get("utm_campaign") ?? "";
    const utmTerm = searchParams.get("utm_term") ?? "";
    const utmContent = searchParams.get("utm_content") ?? "";

    function handleClientValidation(e: React.FormEvent<HTMLFormElement>) {
        const fd = new FormData(e.currentTarget);
        const parsed = CommercialInquirySchema.safeParse({
            name: String(fd.get("name") ?? ""),
            company: String(fd.get("company") ?? ""),
            email: String(fd.get("email") ?? ""),
            phone: String(fd.get("phone") ?? ""),
            message: String(fd.get("message") ?? ""),
            structureInterest: String(fd.get("structureInterest") ?? ""),
            erpLocationId: String(fd.get("erpLocationId") ?? ""),
            erpStructureId: String(fd.get("erpStructureId") ?? ""),
            erpFaceId: String(fd.get("erpFaceId") ?? ""),
            originPath: String(fd.get("originPath") ?? ""),
            utmSource,
            utmMedium,
            utmCampaign,
            utmTerm,
            utmContent,
        });

        if (!parsed.success) {
            e.preventDefault();
            setClientErrors(extractFieldErrors(parsed.error));
            return;
        }
        setClientErrors({});
    }

    const fallbackMailto = buildAdvisorMailto(
        structureInterest
            ? `Consulta comercial — ${structureInterest}`
            : "Consulta comercial — Espacios publicitarios"
    );

    if (state.status === "success") {
        return (
            <div className="rounded-2xl bg-emerald-500/10 border border-emerald-400/30 p-8 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h3 className="text-xl font-bold text-white">¡Consulta enviada!</h3>
                <p className="text-sm text-emerald-100/90 max-w-md mx-auto leading-relaxed">
                    {state.message}
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-2xl bg-surface-raised border border-white/10 p-6 md:p-8">
            <div className="mb-6">
                <h3 className="text-2xl font-bold text-white tracking-tight">
                    {title}
                </h3>
                <p className="text-sm text-neutral-300 mt-1.5 leading-relaxed">
                    {subtitle}
                </p>
            </div>

            {state.status === "error" && state.message && (
                <div
                    role="alert"
                    className="mb-6 rounded-xl bg-red-500/10 border border-red-400/30 p-4 text-sm text-red-200 flex items-start gap-3"
                >
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <div className="space-y-2">
                        <p>{state.message}</p>
                        <a
                            href={fallbackMailto}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white underline underline-offset-4 hover:text-brand-blue transition-colors"
                        >
                            <Mail className="w-3.5 h-3.5" />
                            Escribir a {COMMERCIAL_ADVISOR.email}
                        </a>
                    </div>
                </div>
            )}

            <form
                ref={formRef}
                action={formAction}
                onSubmit={handleClientValidation}
                noValidate
                className="space-y-4"
            >
                <HoneypotField />
                <input
                    type="hidden"
                    name="erpLocationId"
                    value={context?.erpLocationId ?? ""}
                />
                <input
                    type="hidden"
                    name="erpStructureId"
                    value={context?.erpStructureId ?? ""}
                />
                <input
                    type="hidden"
                    name="erpFaceId"
                    value={context?.erpFaceId ?? ""}
                />
                <input type="hidden" name="originPath" value={resolvedOriginPath} />
                <input type="hidden" name="utmSource" value={utmSource} />
                <input type="hidden" name="utmMedium" value={utmMedium} />
                <input type="hidden" name="utmCampaign" value={utmCampaign} />
                <input type="hidden" name="utmTerm" value={utmTerm} />
                <input type="hidden" name="utmContent" value={utmContent} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label
                            htmlFor="commercial-name"
                            className="text-xs font-semibold uppercase tracking-wider text-neutral-300"
                        >
                            Nombre y apellido *
                        </label>
                        <Input
                            id="commercial-name"
                            name="name"
                            placeholder="Ej. Laura Gómez"
                            autoComplete="name"
                            required
                            aria-invalid={Boolean(mergedErrors.name)}
                            className="bg-surface-sunken/80 border-white/10"
                        />
                        {mergedErrors.name && (
                            <p className="text-xs text-red-300">{mergedErrors.name}</p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <label
                            htmlFor="commercial-company"
                            className="text-xs font-semibold uppercase tracking-wider text-neutral-300"
                        >
                            Empresa *
                        </label>
                        <Input
                            id="commercial-company"
                            name="company"
                            placeholder="Nombre de tu empresa o agencia"
                            autoComplete="organization"
                            required
                            aria-invalid={Boolean(mergedErrors.company)}
                            className="bg-surface-sunken/80 border-white/10"
                        />
                        {mergedErrors.company && (
                            <p className="text-xs text-red-300">{mergedErrors.company}</p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label
                            htmlFor="commercial-email"
                            className="text-xs font-semibold uppercase tracking-wider text-neutral-300"
                        >
                            Email *
                        </label>
                        <Input
                            id="commercial-email"
                            name="email"
                            type="email"
                            placeholder="nombre@empresa.com.ar"
                            autoComplete="email"
                            required
                            aria-invalid={Boolean(mergedErrors.email)}
                            className="bg-surface-sunken/80 border-white/10"
                        />
                        {mergedErrors.email && (
                            <p className="text-xs text-red-300">{mergedErrors.email}</p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <label
                            htmlFor="commercial-phone"
                            className="text-xs font-semibold uppercase tracking-wider text-neutral-300"
                        >
                            Teléfono / WhatsApp *
                        </label>
                        <Input
                            id="commercial-phone"
                            name="phone"
                            type="tel"
                            placeholder="+54 11 5555 0100"
                            autoComplete="tel"
                            required
                            aria-invalid={Boolean(mergedErrors.phone)}
                            className="bg-surface-sunken/80 border-white/10"
                        />
                        {mergedErrors.phone && (
                            <p className="text-xs text-red-300">{mergedErrors.phone}</p>
                        )}
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label
                        htmlFor="commercial-structure"
                        className="text-xs font-semibold uppercase tracking-wider text-neutral-300"
                    >
                        Ubicación de interés
                    </label>
                    <Input
                        id="commercial-structure"
                        name="structureInterest"
                        value={structureInterest}
                        onChange={(e) =>
                            setUserOverride({ contextKey, value: e.target.value })
                        }
                        placeholder="Ej. Ruta 2 Dolores, Ezeiza, o escribí la zona que buscás"
                        className="bg-surface-sunken/80 border-white/10"
                    />
                    {mergedErrors.structureInterest && (
                        <p className="text-xs text-red-300">
                            {mergedErrors.structureInterest}
                        </p>
                    )}
                </div>

                <div className="space-y-1.5">
                    <label
                        htmlFor="commercial-message"
                        className="text-xs font-semibold uppercase tracking-wider text-neutral-300"
                    >
                        Mensaje *
                    </label>
                    <Textarea
                        id="commercial-message"
                        name="message"
                        placeholder="Contanos fechas estimadas, duración de la campaña o cualquier consulta sobre esta ubicación..."
                        required
                        aria-invalid={Boolean(mergedErrors.message)}
                        className="bg-surface-sunken/80 border-white/10 min-h-[120px]"
                    />
                    {mergedErrors.message && (
                        <p className="text-xs text-red-300">{mergedErrors.message}</p>
                    )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        isLoading={isPending}
                        className="w-full sm:w-auto gap-2 rounded-lg"
                    >
                        {!isPending && <Send className="w-4 h-4" />}
                        {isPending ? "Enviando consulta..." : "Consultar por esta ubicación"}
                    </Button>

                    <p className="text-xs text-neutral-400">
                        Respuesta directa de {COMMERCIAL_ADVISOR.name}.
                    </p>
                </div>
            </form>
        </div>
    );
}
