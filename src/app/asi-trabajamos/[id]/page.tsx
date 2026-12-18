import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { MediaGallery } from "@/components/sections/MediaGallery";
import { FEATURED_PROJECTS } from "@/lib/media-showcase";

interface ProjectPageProps {
    params: Promise<{ id: string }>;
}

export function generateStaticParams() {
    return FEATURED_PROJECTS.map((project) => ({
        id: project.id,
    }));
}

export async function generateMetadata({
    params,
}: ProjectPageProps): Promise<Metadata> {
    const { id } = await params;
    const project = FEATURED_PROJECTS.find((p) => p.id === id);

    if (!project) {
        return {
            title: "Proyecto no encontrado | Zona Urbana",
        };
    }

    return {
        title: `${project.title} | Así Trabajamos · Zona Urbana`,
        description: project.description,
    };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
    const { id } = await params;
    const project = FEATURED_PROJECTS.find((p) => p.id === id);

    if (!project) {
        notFound();
    }

    const otherProjects = FEATURED_PROJECTS.filter((p) => p.id !== project.id);

    return (
        <div className="min-h-screen flex flex-col bg-brand-dark text-white selection:bg-brand-blue selection:text-white">
            <Navbar />

            <main className="flex-1 pt-28 md:pt-36">
                {/* Header del Proyecto */}
                <section className="relative overflow-hidden pb-12 md:pb-16 border-b border-white/10">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-brand-blue/15 blur-3xl"
                    />

                    <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10 space-y-6">
                        <Link
                            href="/asi-trabajamos"
                            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-300 hover:text-brand-blue transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Volver a Así Trabajamos</span>
                        </Link>

                        <div className="space-y-4 max-w-3xl">
                            <div className="flex flex-wrap items-center gap-3">
                                <span className="px-3 py-1 rounded-full bg-brand-blue/15 border border-brand-blue/30 text-[11px] font-bold uppercase tracking-widest text-brand-blue">
                                    {project.tag}
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-neutral-300">
                                    <MapPin className="w-4 h-4 text-brand-blue" />
                                    {project.location}
                                </span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-[1.05]">
                                {project.title}
                            </h1>

                            <p className="text-neutral-300 text-lg md:text-xl leading-relaxed">
                                {project.description}
                            </p>
                        </div>
                    </div>
                </section>

                {/* Galería completa de fotos y videos del proyecto */}
                <MediaGallery
                    items={project.media}
                    eyebrow="Archivo Completo del Proyecto"
                    heading={`Fotos y Videos de ${project.title}`}
                    description="Explorá cada instancia del desarrollo, producción en taller y montaje final."
                />

                {/* Otros proyectos + CTA */}
                <section className="py-16 md:py-20 border-t border-white/10 bg-surface-sunken/70">
                    <div className="container mx-auto px-4 md:px-8 max-w-7xl space-y-10">
                        {otherProjects.length > 0 && (
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-white/10">
                                <div>
                                    <p className="text-xs font-black uppercase tracking-[0.25em] text-brand-blue">
                                        Seguir recorriendo
                                    </p>
                                    <h2 className="text-2xl font-display font-bold text-white mt-1">
                                        Otros proyectos destacados
                                    </h2>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {otherProjects.map((other) => (
                                        <Link
                                            key={other.id}
                                            href={`/asi-trabajamos/${other.id}`}
                                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-sm font-semibold text-white transition-all"
                                        >
                                            <span>{other.title}</span>
                                            <ArrowRight className="w-4 h-4 text-brand-blue" />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="text-center space-y-5 max-w-3xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-display font-bold">
                                ¿Querés desarrollar un proyecto similar para tu marca?
                            </h2>
                            <p className="text-neutral-300 text-base md:text-lg">
                                Escribinos y te asesoramos en diseño, fabricación propia e
                                instalación en todo el país.
                            </p>
                            <div className="flex flex-wrap justify-center gap-4">
                                <Link
                                    href="/#contacto"
                                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand-blue hover:bg-brand-blue/90 text-white font-semibold transition-all shadow-lg shadow-brand-blue/25"
                                >
                                    <span>Cotizar un proyecto</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                                <Link
                                    href="/asi-trabajamos"
                                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold transition-all"
                                >
                                    <span>Volver a Así Trabajamos</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <WhatsAppButton />
            <Footer />
        </div>
    );
}
