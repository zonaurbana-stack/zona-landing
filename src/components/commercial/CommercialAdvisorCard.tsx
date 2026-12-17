import { Mail, UserCheck, ArrowUpRight } from "lucide-react";
import { COMMERCIAL_ADVISOR, buildAdvisorMailto } from "@/lib/commercial/advisor";

interface CommercialAdvisorCardProps {
    subject?: string;
    compact?: boolean;
}

export function CommercialAdvisorCard({
    subject,
    compact = false,
}: CommercialAdvisorCardProps) {
    const mailtoHref = buildAdvisorMailto(
        subject ?? "Solicitud de propuesta comercial — Zona Urbana Publicidad"
    );

    return (
        <div
            className={
                compact
                    ? "rounded-xl bg-surface-sunken/80 border border-white/10 p-5"
                    : "rounded-2xl bg-surface-sunken/90 border border-white/10 p-6 md:p-8"
            }
        >
            <div className="flex items-center gap-2.5 text-brand-blue mb-3">
                <UserCheck className="w-4 h-4 shrink-0" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em]">
                    Atención Comercial Directa
                </span>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                {COMMERCIAL_ADVISOR.name}
            </h3>
            <p className="text-sm text-neutral-300 mt-1">
                {COMMERCIAL_ADVISOR.role}
            </p>

            <p className="text-sm text-neutral-400 leading-relaxed mt-4">
                Te asesoramos en la selección de ubicaciones estratégicas, disponibilidad real y armado de propuestas a medida para tu marca.
            </p>

            <a
                href={mailtoHref}
                className="mt-5 inline-flex items-center gap-2.5 text-sm font-medium text-white bg-white/[0.06] hover:bg-brand-blue border border-white/10 hover:border-brand-blue rounded-lg px-4 py-2.5 transition-all duration-200 break-all"
            >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{COMMERCIAL_ADVISOR.email}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-75" />
            </a>
        </div>
    );
}
