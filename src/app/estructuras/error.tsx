"use client";

import { AlertTriangle, RefreshCw, Mail } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { COMMERCIAL_ADVISOR, buildAdvisorMailto } from "@/lib/commercial/advisor";

export default function EstructurasError({
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="flex min-h-screen flex-col bg-brand-dark text-white">
            <Navbar />
            <main className="flex-1 flex items-center justify-center px-4 pt-32 pb-20">
                <div className="max-w-lg w-full rounded-2xl bg-surface-raised border border-white/10 p-8 text-center space-y-5">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center mx-auto">
                        <AlertTriangle className="w-6 h-6 text-amber-400" />
                    </div>
                    <div className="space-y-2">
                        <h1 className="text-2xl font-bold text-white">
                            No pudimos cargar las estructuras
                        </h1>
                        <p className="text-sm text-neutral-300 leading-relaxed">
                            Ocurrió un inconveniente temporal al consultar el catálogo. Podés reintentar o escribirle directamente a nuestro asesor comercial.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <Button
                            type="button"
                            variant="primary"
                            onClick={reset}
                            className="gap-2 rounded-lg"
                        >
                            <RefreshCw className="w-4 h-4" />
                            Reintentar
                        </Button>
                        <a
                            href={buildAdvisorMailto("Consulta sobre catálogo de estructuras")}
                            className="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/10 text-sm font-medium text-white transition-colors"
                        >
                            <Mail className="w-4 h-4" />
                            {COMMERCIAL_ADVISOR.email}
                        </a>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
