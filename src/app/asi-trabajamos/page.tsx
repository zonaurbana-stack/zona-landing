import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { MediaGallery } from "@/components/sections/MediaGallery";
import {
    FEATURED_PROJECTS,
    PREMIUM_WORKS_MEDIA,
    PROCESS_STEPS,
} from "@/lib/media-showcase";

export const metadata: Metadata = {
    title: "Así Trabajamos | Proyectos Premium · Zona Urbana",
    description:
        "Conocé proyectos destacados como Duty Posadas y Aeropuerto, otros trabajos en fotos y videos, y nuestro método de trabajo en Zona Urbana.",
};

export default function AsiTrabajamosPage() {
    return (
        <div className="min-h-screen flex flex-col bg-brand-dark text-white selection:bg-brand-blue selection:text-white">
            <Navbar />

            <main className="flex-1 pt-28 md:pt-36">
                {/* Hero limpio (solo título y descripción, sin foto) */}
                <section className="relative overflow-hidden pb-14 md:pb-20 border-b border-white/10">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-brand-blue/15 blur-3xl"
                    />

                    <div className="container mx-auto px-4 md:px-8 max-w-5xl relative z-10 text-center space-y-6">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-blue/15 border border-brand-blue/30 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                            <Sparkles className="w-3.5 h-3.5" />
                            Estándar de Calidad Zona Urbana
                        </span>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-[1.05]">
                            Así trabajamos cada{" "}
                            <span className="text-brand-blue">proyecto premium</span>
                        </h1>

                        <p className="text-neutral-300 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
                            Desde el relevamiento estratégico del punto hasta el montaje en
                            altura y el control lumínico 24/7. Producimos en taller propio
                            para garantizar terminación impecable y presencia duradera en las
                            ubicaciones más exigentes.
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                            <Link
                                href="/#contacto"
                                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-blue hover:bg-brand-blue/90 text-white font-semibold transition-all shadow-lg shadow-brand-blue/25"
                            >
                                <span>Cotizar un proyecto</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                href="/formatos"
                                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold transition-all"
                            >
                                <span>Explorar formatos</span>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Proyectos Destacados: Duty Posadas, Aeropuerto, etc. */}
                <FeaturedProjects projects={FEATURED_PROJECTS} />

                {/* Otros Trabajos: fotos y videos sueltos */}
                <MediaGallery
                    items={PREMIUM_WORKS_MEDIA}
                    eyebrow="Galería de Obras"
                    heading="Otros Trabajos"
                    description="Fotos y videos sueltos de instalaciones en pantallas LED, terrazas, medianeras, columnas, cartelería vial y marquesinas comerciales."
                />

                {/* Método de trabajo en 4 pasos (al final antes del cierre) */}
                <section className="py-12 md:py-16 bg-brand-darker border-t border-white/10">
                    <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-2xl space-y-3 mb-12">
                            <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-brand-blue">
                                <span className="w-6 h-px bg-brand-blue" />
                                Método de Trabajo
                            </span>
                            <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight">
                                Cuatro etapas, cero improvisación
                            </h2>
                            <p className="text-neutral-300 text-base md:text-lg">
                                Controlamos toda la cadena productiva para responder con rapidez,
                                precisión técnica y estética de alto nivel.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {PROCESS_STEPS.map((step) => (
                                <div
                                    key={step.number}
                                    className="rounded-2xl border border-white/10 bg-surface-raised/85 p-6 flex flex-col justify-between gap-6 hover:border-brand-blue/40 transition-colors"
                                >
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-3xl font-display font-black text-brand-blue">
                                                {step.number}
                                            </span>
                                            <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                                                {step.subtitle}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-display font-bold text-white">
                                            {step.title}
                                        </h3>
                                        <p className="text-sm text-neutral-300 leading-relaxed">
                                            {step.description}
                                        </p>
                                    </div>

                                    <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-semibold text-neutral-200">
                                        <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                                        <span>{step.deliverable}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Final */}
                <section className="py-16 md:py-20 border-t border-white/10 bg-surface-sunken/70">
                    <div className="container mx-auto px-4 md:px-8 max-w-5xl text-center space-y-6">
                        <h2 className="text-3xl md:text-4xl font-display font-bold">
                            ¿Querés que tu marca sea el próximo trabajo destacado?
                        </h2>
                        <p className="text-neutral-300 text-base md:text-lg max-w-2xl mx-auto">
                            Contanos qué zona querés cubrir o qué proyecto necesitás producir y
                            nuestro equipo te asesora con opciones reales y disponibilidad.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link
                                href="/#contacto"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand-blue hover:bg-brand-blue/90 text-white font-semibold transition-all shadow-lg shadow-brand-blue/25"
                            >
                                <span>Hablar con un asesor</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                href="/nuestro-equipo"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold transition-all"
                            >
                                <span>Conocer nuestro equipo e historia</span>
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <WhatsAppButton />
            <Footer />
        </div>
    );
}
