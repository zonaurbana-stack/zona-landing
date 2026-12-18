import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Users, Wrench } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { MediaGallery } from "@/components/sections/MediaGallery";
import {
    HISTORY_MILESTONES,
    TEAM_CAPABILITIES,
    TEAM_MEDIA,
} from "@/lib/media-showcase";

export const metadata: Metadata = {
    title: "Nuestro Equipo e Historia | Zona Urbana",
    description:
        "Conocé la historia de Zona Urbana desde 2008, nuestro taller gráfico y de herrería de 200 m², maquinaria propia y el equipo detrás de cada instalación.",
};

export default function NuestroEquipoPage() {
    return (
        <div className="min-h-screen flex flex-col bg-brand-dark text-white selection:bg-brand-blue selection:text-white">
            <Navbar />

            <main className="flex-1 pt-28 md:pt-36">
                {/* Hero */}
                <section className="relative overflow-hidden pb-16 md:pb-24 border-b border-white/10">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-24 left-0 w-[420px] h-[420px] rounded-full bg-brand-blue/15 blur-3xl"
                    />

                    <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                            <div className="lg:col-span-7 space-y-6">
                                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-blue/15 border border-brand-blue/30 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                                    <Users className="w-3.5 h-3.5" />
                                    Desde 2008 · Zona Urbana
                                </span>

                                <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-[1.05]">
                                    Nuestro equipo y la{" "}
                                    <span className="text-brand-blue">historia</span> que nos
                                    impulsa
                                </h1>

                                <p className="text-neutral-300 text-lg md:text-xl leading-relaxed max-w-2xl">
                                    Zona Urbana nació en 2008 con el objetivo de disfrutar de
                                    nuestra pasión. Hoy combinamos taller gráfico propio,
                                    herrería de 200 m², tecnología LED y un equipo técnico que
                                    traslada ese compromiso a cada producto final.
                                </p>

                                <div className="flex flex-wrap items-center gap-4 pt-2">
                                    <Link
                                        href="/asi-trabajamos"
                                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-blue hover:bg-brand-blue/90 text-white font-semibold transition-all shadow-lg shadow-brand-blue/25"
                                    >
                                        <span>Ver trabajos premium</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                    <Link
                                        href="/#contacto"
                                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold transition-all"
                                    >
                                        <span>Contactar al equipo</span>
                                    </Link>
                                </div>
                            </div>

                            <div className="lg:col-span-5">
                                <div className="relative aspect-[9/16] max-w-[360px] mx-auto rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-surface-sunken">
                                    <Image
                                        src="/equipo/equipo-6.jpeg"
                                        alt="Equipo de Zona Urbana trabajando en el taller"
                                        fill
                                        priority
                                        sizes="(max-width: 1024px) 100vw, 360px"
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <p className="text-[11px] font-bold uppercase tracking-widest text-brand-blue">
                                            Equipo en Territorio
                                        </p>
                                        <p className="text-sm font-display font-bold text-white">
                                            Taller propio y montaje en todo AMBA
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Historia de Zona Urbana */}
                <section className="py-16 md:py-24 bg-brand-darker border-b border-white/10">
                    <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                            {/* Relato completo */}
                            <div className="lg:col-span-6 space-y-6">
                                <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-brand-blue">
                                    <span className="w-6 h-px bg-brand-blue" />
                                    Nuestra Historia
                                </span>
                                <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight">
                                    Pasión por hacer bien cada trabajo
                                </h2>

                                <div className="space-y-5 text-neutral-300 text-base md:text-lg leading-relaxed">
                                    <p>
                                        <span className="text-brand-blue font-semibold">
                                            Zona Urbana
                                        </span>{" "}
                                        nace por el año 2008, creada con el objetivo de disfrutar
                                        de nuestra pasión y de lo que nos gusta hacer.
                                    </p>
                                    <p>
                                        Gracias a esa vocación venimos creciendo constantemente,
                                        tanto en el área de carteles en vía pública como en
                                        nuestro taller gráfico: contamos con máquinas propias de
                                        impresión de gran formato (Roland 1,60 m), corte de vinilo
                                        (Roland 1,20 m), corte para letras corpóreas, pantógrafo
                                        CNC y un taller para herrería de 200 m². En estos años
                                        fuimos invirtiendo de forma continua para cumplir con los
                                        objetivos y necesidades que cada cliente nos presenta.
                                    </p>
                                    <p className="p-5 rounded-2xl bg-brand-blue/10 border border-brand-blue/20 text-neutral-200">
                                        Hoy seguimos innovando en el mercado incorporando
                                        publicidad digital con pantallas LED de última generación,
                                        brindando soluciones dinámicas y de alto impacto visual
                                        para darle mayor visibilidad a cada marca.
                                    </p>
                                    <p>
                                        Innovamos constantemente nuestros productos para que la
                                        imaginación de cada cliente se una con nuestras
                                        creaciones, dando respuestas rápidas, efectivas y
                                        duraderas. La única manera de hacer bien nuestro trabajo es
                                        ser apasionados en lo que hacemos, disfrutarlo y
                                        trasladarlo al producto final.
                                    </p>
                                </div>
                            </div>

                            {/* Línea de tiempo */}
                            <div className="lg:col-span-6 space-y-4">
                                {HISTORY_MILESTONES.map((milestone) => (
                                    <div
                                        key={milestone.year}
                                        className="rounded-2xl border border-white/10 bg-surface-raised/85 p-6 flex gap-5 hover:border-brand-blue/40 transition-colors"
                                    >
                                        <div className="shrink-0 w-20 text-center">
                                            <span className="inline-block px-2.5 py-1 rounded-lg bg-brand-blue/15 border border-brand-blue/30 text-sm font-display font-black text-brand-blue">
                                                {milestone.year}
                                            </span>
                                        </div>
                                        <div className="space-y-1.5">
                                            <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">
                                                {milestone.badge}
                                            </span>
                                            <h3 className="text-xl font-display font-bold text-white">
                                                {milestone.title}
                                            </h3>
                                            <p className="text-sm text-neutral-300 leading-relaxed">
                                                {milestone.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Infraestructura del equipo */}
                        <div className="mt-16 pt-12 border-t border-white/10">
                            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-brand-blue mb-6">
                                <Wrench className="w-4 h-4" />
                                <span>Equipamiento e Infraestructura Propia</span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                {TEAM_CAPABILITIES.map((cap) => (
                                    <div
                                        key={cap.title}
                                        className="rounded-2xl border border-white/10 bg-surface-sunken/80 p-5 space-y-2"
                                    >
                                        <p className="text-2xl font-display font-black text-brand-blue">
                                            {cap.metric}
                                        </p>
                                        <h3 className="text-base font-display font-bold text-white">
                                            {cap.title}
                                        </h3>
                                        <p className="text-xs text-neutral-300 leading-relaxed">
                                            {cap.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Galería del Equipo (Fotos) */}
                <MediaGallery
                    items={TEAM_MEDIA}
                    eyebrow="Personas, Taller & Flota"
                    heading="Nuestro Equipo en Fotos"
                    description="Conocé nuestro taller gráfico y de herrería en Ezeiza, nuestra flota y al equipo técnico trabajando en cada montaje."
                />

                {/* CTA Final */}
                <section className="py-16 md:py-20 border-t border-white/10 bg-surface-sunken/70">
                    <div className="container mx-auto px-4 md:px-8 max-w-5xl text-center space-y-6">
                        <h2 className="text-3xl md:text-4xl font-display font-bold">
                            Visitá nuestro taller o planificá tu próxima campaña
                        </h2>
                        <p className="text-neutral-300 text-base md:text-lg max-w-2xl mx-auto">
                            Estamos en Trieste 110, Ezeiza. Escribinos para coordinar una
                            reunión o recibir asesoramiento sobre nuestros soportes y
                            producción gráfica.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link
                                href="/#contacto"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand-blue hover:bg-brand-blue/90 text-white font-semibold transition-all shadow-lg shadow-brand-blue/25"
                            >
                                <span>Contactar ahora</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                href="/asi-trabajamos"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold transition-all"
                            >
                                <span>Ver trabajos premium</span>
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
