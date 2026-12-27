"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { TrustedBrands } from "@/components/ui/TrustedBrands";
import { BillboardFormat } from "@/lib/formats";
import { AvailableFormatsStrip } from "@/components/ui/AvailableFormatsStrip";
import { LiveAdScreen } from "@/components/ui/LiveAdScreen";

const SLIDE_DURATION_MS = 5000;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
    const preference = window.matchMedia(REDUCED_MOTION_QUERY);
    preference.addEventListener("change", onChange);
    return () => preference.removeEventListener("change", onChange);
}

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
    const galleryRef = useRef<HTMLDivElement>(null);
    const isGalleryInView = useInView(galleryRef, { amount: 0.1 });
    const prefersReducedMotion = useSyncExternalStore(
        subscribeToReducedMotion,
        () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
        () => false,
    );
    const [currentIndex, setCurrentIndex] = useState(0);
    const [playbackPreference, setPlaybackPreference] = useState<boolean | null>(null);
    const [isPhotoHovered, setIsPhotoHovered] = useState(false);
    const isPlaying = playbackPreference ?? !prefersReducedMotion;
    const shouldRotate = isPlaying && isGalleryInView && !isPhotoHovered;
    const activeSlide = slides[currentIndex];
    const hasFormats = formats.length > 0;
    const activeFormats = formats.reduce((sum, format) => sum + format.count, 0);

    useEffect(() => {
        if (!shouldRotate) return;

        const timer = window.setInterval(() => {
            setCurrentIndex((index) => (index + 1) % slides.length);
        }, SLIDE_DURATION_MS);
        return () => window.clearInterval(timer);
    }, [shouldRotate]);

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

    const pause = () => setPlaybackPreference(false);
    const moveBy = (offset: number) => {
        pause();
        setCurrentIndex((index) => (index + offset + slides.length) % slides.length);
    };

    return (
        <section className="relative overflow-hidden bg-brand-darker pt-20">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[44rem] overflow-hidden">
                <div className="absolute inset-0 bg-[url('/via-publica/zonanoche.jpg')] bg-cover bg-center opacity-15" />
                <div className="absolute inset-0 bg-linear-to-b from-transparent to-brand-darker" />
            </div>

            <div className="relative mx-auto w-full max-w-7xl px-6 pb-12 pt-10 md:px-12 lg:pb-16 lg:pt-16">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 xl:gap-14">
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
                                className="inline-flex min-h-11 items-center rounded-md bg-red-700 px-5 text-sm font-bold text-white hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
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
                        ref={galleryRef}
                        role="group"
                        aria-label="Galería de cartelería"
                        className="relative w-full max-w-3xl lg:col-span-7 lg:ml-auto"
                    >
                        <figure
                            onPointerEnter={(event) => {
                                if (event.pointerType === "mouse") setIsPhotoHovered(true);
                            }}
                            onPointerLeave={() => setIsPhotoHovered(false)}
                            className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-raised sm:aspect-video lg:aspect-[4/3]"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={activeSlide.image}
                                alt=""
                                decoding="async"
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                            <figcaption
                                aria-live={isPlaying ? "off" : "polite"}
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
                                onClick={() => setPlaybackPreference(!isPlaying)}
                                aria-label={isPlaying ? "Pausar carrusel" : "Reproducir carrusel"}
                                className="inline-grid size-11 cursor-pointer place-items-center rounded-full border border-white/45 text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                                {isPlaying ? <Pause aria-hidden="true" className="size-5" /> : <Play aria-hidden="true" className="size-5" />}
                            </button>
                            <button
                                type="button"
                                onFocus={pause}
                                onClick={() => moveBy(-1)}
                                aria-label="Imagen anterior"
                                className="inline-grid size-11 cursor-pointer place-items-center rounded-full border border-white/45 text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                                <ChevronLeft aria-hidden="true" className="size-5" />
                            </button>
                            <button
                                type="button"
                                onFocus={pause}
                                onClick={() => moveBy(1)}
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

                <div className={`mt-10 items-center gap-8 border-t border-white/15 pt-8 lg:grid-cols-[minmax(0,1fr)_14rem] ${hasFormats ? "grid" : "hidden lg:grid"}`}>
                    {hasFormats && <AvailableFormatsStrip formats={formats} />}
                    <div className="hidden w-56 lg:col-start-2 lg:row-start-1 lg:block">
                        <LiveAdScreen activeFormats={activeFormats} href="#mapa" showPole={false} />
                    </div>
                </div>

                <div className="mt-10 hidden border-t border-white/15 pt-8 lg:block">
                    <TrustedBrands />
                </div>
            </div>
        </section>
    );
}
