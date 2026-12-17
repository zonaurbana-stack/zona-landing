import { ArrowDownRight } from "lucide-react";

interface MobileStickyCtaProps {
    label?: string;
    subtitle?: string;
    href?: string;
}

export function MobileStickyCta({
    label = "Consultar por esta ubicación",
    subtitle = "Asesoramiento comercial directo",
    href = "#consulta-comercial",
}: MobileStickyCtaProps) {
    return (
        <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-surface-sunken/95 backdrop-blur-lg border-t border-white/10 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 truncate">
                        {subtitle}
                    </p>
                    <p className="text-xs font-bold text-white truncate">
                        Zona Urbana Publicidad
                    </p>
                </div>

                <a
                    href={href}
                    className="shrink-0 inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-brand-blue hover:bg-brand-blue/90 text-xs font-bold text-white shadow-[0_4px_16px_rgba(220,38,38,0.35)]"
                >
                    {label}
                    <ArrowDownRight className="w-4 h-4" />
                </a>
            </div>
        </div>
    );
}
