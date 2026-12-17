"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TrustedBrands } from "@/components/ui/TrustedBrands";
import { BillboardFormat } from "@/lib/formats";
import { AvailableFormatsStrip } from "@/components/ui/AvailableFormatsStrip";
import { LiveAdScreen } from "@/components/ui/LiveAdScreen";

const SLIDE_DURATION_MS = 5000;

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
    const sectionRef = useRef<HTMLElement>(null);
    const isHeroInView = useInView(sectionRef, { amount: 0.1 });
    const reduceMotion = useReducedMotion();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const activeSlide = slides[currentIndex % slides.length];
    const hasFormats = formats && formats.length > 0;
    const activeFormats = formats.reduce((sum, f) => sum + f.count, 0);

    const shouldAutoAdvance = isHeroInView && !isPaused;

    // Auto-avance pausado cuando el usuario sale del Hero o pasa el cursor sobre el carrusel
    useEffect(() => {
        if (!shouldAutoAdvance) return;
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % slides.length);
        }, SLIDE_DURATION_MS);
        return () => clearInterval(timer);
    }, [shouldAutoAdvance]);

    // Precargar la siguiente foto para transición sin parpadeo
    useEffect(() => {
        const nextSlide = slides[(currentIndex + 1) % slides.length];
        if (!nextSlide) return;
        const img = new window.Image();
        img.src = nextSlide.image;
    }, [currentIndex]);

    const goPrev = () => setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
    const goNext = () => setCurrentIndex((prev) => (prev + 1) % slides.length);

    return (
        <section ref={sectionRef} className="relative min-h-[90vh] flex flex-col justify-center bg-surface overflow-hidden pt-20">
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
                {/* TOP (desktop): AVAILABLE FORMATS LIVE — en celular va debajo del carrusel */}
                {hasFormats && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="hidden lg:block mb-14"
                    >
                        <AvailableFormatsStrip formats={formats} />
                    </motion.div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-12 items-center">

                    {/* LEFT: CONTENT */}
                    <div className="lg:col-span-5 space-y-10">
                        <motion.div
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10"
                        >
                            <span className="relative flex h-2 w-2">
                                {!reduceMotion && (
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75" />
                                )}
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue" />
                            </span>
                            <span className="text-[10px] font-black uppercase tracking-[0.35em] text-white/70">Líderes en Publicidad Exterior</span>
                        </motion.div>

                        <h1 className="space-y-2">
                            <motion.span
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                                className="block text-5xl md:text-7xl xl:text-8xl font-black text-white uppercase tracking-tighter leading-[0.85]"
                            >
                                TU MARCA
                            </motion.span>
                            <motion.span
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                className="block text-5xl md:text-7xl xl:text-8xl font-black text-brand-blue uppercase tracking-tighter leading-[0.85] text-glow"
                            >
                                SIN LÍMITES
                            </motion.span>
                        </h1>

                        <motion.p
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                            className="text-lg text-white/55 max-w-md leading-relaxed"
                        >
                            Estrategias masivas de impacto visual. Conectamos tu marca con audiencias reales en los puntos más estratégicos del país.
                        </motion.p>
                    </div>

                    {/* RIGHT: PHOTO CAROUSEL */}
                    <div className="lg:col-span-7 relative w-full mt-8 lg:mt-0">

                        {/* Carousel */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            onMouseEnter={() => setIsPaused(true)}
                            onMouseLeave={() => setIsPaused(false)}
                            className="group/carousel relative w-full aspect-video lg:aspect-[4/3] max-w-3xl ml-auto"
                        >
                            {/* Frames Decorative */}
                            <div className="absolute -inset-4 border border-white/5 rounded-[2rem] pointer-events-none transition-colors duration-500 group-hover/carousel:border-white/10" />
                            <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-brand-blue/25 via-transparent to-white/10 opacity-60 pointer-events-none" />

                            {/* Pantalla digital en notebooks: flota sobre la esquina del carrusel.
                                En pantallas anchas va arriba a la derecha, fuera del container. */}
                            <div className="hidden lg:block min-[110rem]:hidden absolute z-20 -top-12 -right-6 xl:-right-10 w-[210px] xl:w-[240px]">
                                <LiveAdScreen activeFormats={activeFormats} href="#mapa" showPole={false} />
                            </div>

                            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 bg-surface-raised shadow-2xl">
                                <AnimatePresence initial={false}>
                                    <motion.div
                                        key={currentIndex}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                                        className="absolute inset-0 will-change-transform"
                                    >
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={activeSlide.image}
                                            alt={activeSlide.title}
                                            decoding="async"
                                            className="absolute inset-0 w-full h-full object-cover object-center animate-ken-burns"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                                        {/* Slide Content */}
                                        <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-28">
                                            <div className="flex flex-wrap items-center gap-2 mb-3">
                                                <span className="px-3 py-1 bg-brand-blue text-[10px] font-black text-white uppercase tracking-widest rounded-sm inline-block shadow-lg">
                                                    {activeSlide.tag}
                                                </span>
                                                <span className="px-2.5 py-1 bg-black/55 backdrop-blur-sm border border-white/15 text-[10px] font-semibold text-white/80 uppercase tracking-wider rounded-sm">
                                                    {activeSlide.format}
                                                </span>
                                            </div>
                                            <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white uppercase tracking-tight mb-1">
                                                {activeSlide.title}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-white/60 font-medium uppercase tracking-widest">
                                                {activeSlide.location}
                                            </p>
                                        </div>
                                    </motion.div>
                                </AnimatePresence>

                                {/* Flechas sutiles al hover */}
                                <button
                                    type="button"
                                    onClick={goPrev}
                                    aria-label="Imagen anterior"
                                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 border border-white/15 text-white/80 hover:text-white flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                </button>
                                <button
                                    type="button"
                                    onClick={goNext}
                                    aria-label="Siguiente imagen"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 border border-white/15 text-white/80 hover:text-white flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer"
                                >
                                    <ChevronRight className="w-4 h-4" />
                                </button>

                                {/* Controls con barra de progreso GPU en el dot activo */}
                                <div className="hidden sm:flex absolute bottom-8 right-8 gap-1.5 z-10 items-center">
                                    {slides.map((_, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            onClick={() => setCurrentIndex(i)}
                                            aria-label={`Slide ${i + 1}`}
                                            aria-current={i === currentIndex ? "true" : undefined}
                                            className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${i === currentIndex ? "w-8 bg-white/25" : "w-1.5 bg-white/25 hover:bg-white/50"}`}
                                        >
                                            {i === currentIndex && (
                                                <motion.span
                                                    key={`progress-${currentIndex}-${shouldAutoAdvance}`}
                                                    className="absolute inset-0 bg-brand-blue origin-left will-change-transform"
                                                    initial={{ scaleX: shouldAutoAdvance ? 0 : 1 }}
                                                    animate={{ scaleX: 1 }}
                                                    transition={{
                                                        duration: shouldAutoAdvance ? SLIDE_DURATION_MS / 1000 : 0,
                                                        ease: "linear",
                                                    }}
                                                />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* MOBILE: AVAILABLE FORMATS LIVE */}
                {hasFormats && (
                    <div className="lg:hidden mt-16">
                        <AvailableFormatsStrip formats={formats} />
                    </div>
                )}

                {/* BOTTOM (desktop): BRANDS MARQUEE — en celular va en Portfolio */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="hidden lg:block mt-24 pt-12 border-t border-white/5"
                >
                    <TrustedBrands />
                </motion.div>
            </div>

            {/* Scroll Indicator (CSS GPU-composited) */}
            <div
                aria-hidden="true"
                className="animate-scroll-cue absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
            >
                <div className="w-px h-12 bg-gradient-to-b from-transparent via-white/70 to-brand-blue" />
            </div>
        </section>
    );
}
