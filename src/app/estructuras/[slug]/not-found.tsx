import Link from "next/link";
import { MapPinOff, ArrowLeft, Mail } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { COMMERCIAL_ADVISOR, buildAdvisorMailto } from "@/lib/commercial/advisor";

export default function StructureNotFound() {
    return (
        <div className="flex min-h-screen flex-col bg-brand-dark text-white">
            <Navbar />
            <main className="flex-1 flex items-center justify-center px-4 pt-32 pb-20">
                <div className="max-w-lg w-full rounded-2xl bg-surface-raised border border-white/10 p-8 text-center space-y-5">
                    <div className="w-12 h-12 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center mx-auto">
                        <MapPinOff className="w-6 h-6 text-brand-blue" />
                    </div>
                    <div className="space-y-2">
                        <h1 className="text-2xl font-bold text-white">
                            Ubicación no disponible
                        </h1>
                        <p className="text-sm text-neutral-300 leading-relaxed">
                            La estructura que buscás no existe o actualmente no está publicada. Podés explorar el resto del catálogo o consultar directamente con nuestro asesor comercial.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <Link
                            href="/estructuras"
                            className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-brand-blue hover:bg-brand-blue/90 text-sm font-semibold text-white transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Ver todas las estructuras
                        </Link>
                        <a
                            href={buildAdvisorMailto("Consulta por ubicación publicitaria")}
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
