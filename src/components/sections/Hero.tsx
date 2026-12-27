"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TrustedBrands } from "@/components/ui/TrustedBrands";
import { BillboardFormat } from "@/lib/formats";
import { AvailableFormatsStrip } from "@/components/ui/AvailableFormatsStrip";
import { LiveAdScreen } from "@/components/ui/LiveAdScreen";

const slides = [
    {
        image: "/via-publica/mono1.jpeg",
        title: "Acceso Canning",
        location: "Ezeiza - Canning",
        format: "Frente de Ruta",
        impact: "+800K",
        tag: "DISPONIBLE"
    },
    {
        image: "/via-publica/zona.jpg",
        title: "Zona Sur Hub",
        location: "Avenida San Martin",
        format: "Monoposte 10x5m",
        impact: "+500K",
        tag: "DISPONIBLE"
    },  
    
    {
        image: "/via-publica/refuj2.jpg",
        title: "Refugio Zona Urbana",
        location: "Canning",
        format: "Refugio Iluminado",
        impact: "+400K",
        tag: "DISPONIBLE"
    },
    {
        image: "/via-publica/automostaza.jpg",
        title: "Auto Mostaza",
        location: "Castex y Terrarosa",
        format: "Monoposte Gran Formato",
        impact: "+800K",
        tag: "PREMIUM"
    },
    {
        image: "/via-publica/amarazul.jpg",
        title: "Amar Azul & Damas Gratis",
        location: "Espora y Mitre, Adrogué",
        format: "Cartelería + Pantalla LED",
        impact: "+600K",
        tag: "DISPONIBLE"
    },
    {
        image: "/via-publica/cartepubli.jpeg",
        title: "Cartel Vía Pública",
        location: "Principales Accesos",
        format: "Extra",
        impact: "+1M",
        tag: "PREMIUM"
    },
    
    {
        image: "/via-publica/portada.jpeg",
        title: "Stand ICBC",
        location: "Mantenimiento Integral",
        format: "Cartelería LED Indoor",
        impact: "+300K",
        tag: "PREMIUM"
    },
   

    {
        image: "/via-publica/mac3.jpeg",
        title: "Zona Comercial",
        location: "Ezeiza",
        format: "Skyscraper 25x15m",
        impact: "+1.2M",
        tag: "DISPONIBLE"
    }, 
    
    
    {
        image: "/via-publica/pantalla.jpg",
        title: "Impacto Nocturno",
        location: "Principales Accesos",
        format: "Iluminación LED Front",
        impact: "+1M",
        tag: "PREMIUM"
    },
    
    
    {
        image: "/via-publica/po1.jpeg",
        title: "Sector Cowork",
        location: "Stand ICBC",
        format: "Cajeros Automáticos",
        impact: "+300K",
        tag: "PREMIUM"
    },
   
    {
        image: "/via-publica/trocha.jpeg",
        title: "Paseo La Trocha",
        location: "Acceso Principal",
        format: "Letras Corpóreas",
        impact: "+400K",
        tag: "DISPONIBLE"
    },
    {
        image: "/via-publica/trocha2.jpeg",
        title: "Producción e Instalación",
        location: "Paseo La Trocha",
        format: "Letras Corpóreas",
        impact: "+400K",
        tag: "DISPONIBLE"
    },
   
   

];

interface HeroProps {
    formats?: BillboardFormat[];
}

export function Hero({ formats = [] }: HeroProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const activeSlide = slides[currentIndex];
    const hasFormats = formats.length > 0;
    const activeFormats = formats.reduce((sum, format) => sum + format.count, 0);

    useEffect(() => {
        const adjacentIndexes = [
            (currentIndex - 1 + slides.length) % slides.length,
            (currentIndex + 1) % slides.length,
        ];

        for (const index of adjacentIndexes) {
            const image = new window.Image();
            image.src = slides[index].image;
        }
    }, [currentIndex]);

    const goPrev = () => setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
    const goNext = () => setCurrentIndex((prev) => (prev + 1) % slides.length);

    return (
        <section className="relative flex flex-col justify-center overflow-hidden bg-surface pt-20 lg:min-h-[90svh]">
            {/* Background Grid & Effects */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                {/* Main Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-40 scale-105"
                    style={{ backgroundImage: 'url(/via-publica/zonanoche.jpg)' }}
                />

                {/* Overlays for Depth */}
                <div className="absolute inset-0 bg-gradient-to-br from-surface via-surface/80 to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(var(--brand-blue-rgb),0.16)_0%,transparent_60%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_25%_35%,black,transparent_70%)]" />
            </div>

            {/* Pantalla digital: ocupa el hueco a la derecha del container en pantallas anchas */}
            <div
                className="hidden min-[110rem]:block absolute z-10 top-28 w-[clamp(200px,calc(100vw-1536px-96px),320px)]"
                style={{ right: "max(1.5rem, calc((100vw - 1536px - clamp(200px, calc(100vw - 1536px - 96px), 320px)) / 2))" }}
            >
                <LiveAdScreen activeFormats={activeFormats} href="#mapa" />
            </div>

            <div className="container relative z-10 px-6 md:px-12 xl:px-24 py-12 lg:py-20">
                {hasFormats && (
                    <div className="mb-14 hidden lg:block">
                        <AvailableFormatsStrip formats={formats} />
                    </div>
                )}

                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 xl:gap-12">
                    <div className="space-y-6 lg:col-span-5">
                        <h1 className="text-[clamp(2.5rem,10vw,4.5rem)] font-black uppercase leading-[0.95] tracking-[-0.04em] text-white lg:text-[clamp(3.25rem,5vw,5.5rem)]">
                            <span className="block">Tu marca</span>
                            <span className="block">sin límites</span>
                        </h1>
                        <p className="max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
                            Publicidad en vía pública. Conectamos tu marca con audiencias reales en los puntos más estratégicos del país.
                        </p>
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                            <a
                                href="#contacto"
                                className="inline-flex min-h-11 items-center rounded-sm bg-white px-5 text-sm font-bold text-brand-darker hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                            >
                                Consultar por una campaña
                            </a>
                            <a
                                href="#mapa"
                                className="inline-flex min-h-11 items-center text-sm font-semibold text-white underline decoration-white/60 underline-offset-4 hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                            >
                                Ver mapa de cobertura
                            </a>
                        </div>
                    </div>

                    <div
                        role="group"
                        aria-label="Galería de cartelería"
                        className="relative w-full max-w-3xl lg:col-span-7 lg:ml-auto"
                    >
                        {/* Pantalla digital en notebooks. En pantallas anchas va fuera del contenedor. */}
                        <div className="absolute -right-6 -top-12 z-20 hidden w-[210px] lg:block xl:-right-10 xl:w-[240px] min-[110rem]:hidden">
                            <LiveAdScreen activeFormats={activeFormats} href="#mapa" showPole={false} />
                        </div>

                        <figure className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-raised sm:aspect-video lg:aspect-[4/3]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={activeSlide.image}
                                alt=""
                                decoding="async"
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                            <figcaption
                                aria-live="polite"
                                aria-atomic="true"
                                className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/95 via-black/75 to-transparent px-5 pb-5 pt-12 sm:px-8 sm:pb-7"
                            >
                                <p className="text-sm font-medium text-white/90">{activeSlide.format} · {activeSlide.tag}</p>
                                <p className="mt-1 font-display text-xl font-bold text-white sm:text-3xl">{activeSlide.title}</p>
                                <p className="text-sm text-white/90">{activeSlide.location}</p>
                            </figcaption>
                        </figure>

                        <div className="mt-3 flex items-center gap-3">
                            <button
                                type="button"
                                onClick={goPrev}
                                aria-label="Imagen anterior"
                                className="inline-grid size-11 cursor-pointer place-items-center rounded-full border border-white/45 text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                                <ChevronLeft aria-hidden="true" className="size-5" />
                            </button>
                            <button
                                type="button"
                                onClick={goNext}
                                aria-label="Siguiente imagen"
                                className="inline-grid size-11 cursor-pointer place-items-center rounded-full border border-white/45 text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                                <ChevronRight aria-hidden="true" className="size-5" />
                            </button>
                            <span className="text-sm tabular-nums text-white/85">
                                Foto {currentIndex + 1} de {slides.length}
                            </span>
                        </div>
                    </div>
                </div>

                {hasFormats && (
                    <div className="mt-12 lg:hidden">
                        <AvailableFormatsStrip formats={formats} />
                    </div>
                )}

                <div className="mt-20 hidden border-t border-white/10 pt-10 lg:block">
                    <TrustedBrands />
                </div>
            </div>
        </section>
    );
}
