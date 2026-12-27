"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { WorksModal } from "@/components/ui/WorksModal";
import { TrustedBrands } from "@/components/ui/TrustedBrands";
import { PortfolioServiceCard, services } from "./PortfolioServiceCard";

const SERVICE_DURATION_MS = 10000;
const controlClass = "inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function Portfolio() {
    const [activeModal, setActiveModal] = useState<typeof services[0] | null>(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isHovered, setIsHovered] = useState(false);
    const reduceMotion = useReducedMotion();
    const trackRef = useRef<HTMLDivElement>(null);
    const isTrackInView = useInView(trackRef, { amount: 0.25 });
    const scrollRafRef = useRef<number | null>(null);

    useEffect(() => {
        return () => {
            if (scrollRafRef.current !== null) {
                cancelAnimationFrame(scrollRafRef.current);
            }
        };
    }, []);

    const scrollToIndex = useCallback((index: number, behavior: ScrollBehavior) => {
        const container = trackRef.current;
        const card = container?.children[index] as HTMLElement | undefined;
        if (!container || !card) return;

        container.scrollTo({
            left: card.offsetLeft - (container.clientWidth - card.offsetWidth) / 2,
            behavior,
        });
    }, []);

    useEffect(() => {
        if (!isPlaying || reduceMotion || !isTrackInView || isHovered || activeModal) return;

        const timer = window.setInterval(() => {
            if (document.hidden) return;
            const nextIndex = (currentIndex + 1) % services.length;
            scrollToIndex(nextIndex, nextIndex === 0 ? "instant" : "smooth");
        }, SERVICE_DURATION_MS);

        return () => window.clearInterval(timer);
    }, [activeModal, currentIndex, isHovered, isPlaying, isTrackInView, reduceMotion, scrollToIndex]);

    const pause = () => setIsPlaying(false);
    const chooseService = (index: number) => {
        pause();
        const nextIndex = (index + services.length) % services.length;
        scrollToIndex(nextIndex, reduceMotion || Math.abs(nextIndex - currentIndex) > 1 ? "instant" : "smooth");
    };

    // Detect active card on manual scroll (throttled con rAF)
    const handleScroll = () => {
        if (scrollRafRef.current !== null) return;
        scrollRafRef.current = requestAnimationFrame(() => {
            scrollRafRef.current = null;
            if (!trackRef.current) return;
            const container = trackRef.current;
            const centerPos = container.scrollLeft + container.clientWidth / 2;
            const cards = Array.from(container.children) as HTMLElement[];

            let closestIndex = 0;
            let minDistance = Infinity;

            cards.forEach((card, idx) => {
                const cardCenter = card.offsetLeft + card.offsetWidth / 2;
                const distance = Math.abs(centerPos - cardCenter);
                if (distance < minDistance) {
                    minDistance = distance;
                    closestIndex = idx;
                }
            });

            setCurrentIndex((prev) => (prev !== closestIndex ? closestIndex : prev));
        });
    };

    return (
        <section id="portfolio" className="relative scroll-mt-24 overflow-hidden bg-surface py-12 sm:py-16">
            {/* Works Modal con exit transition real */}
            <AnimatePresence>
                {activeModal && (
                    <WorksModal
                        key={activeModal.id}
                        serviceId={activeModal.id}
                        serviceTitle={activeModal.title}
                        accentColor={activeModal.accentColor}
                        onClose={() => setActiveModal(null)}
                    />
                )}
            </AnimatePresence>

            {/* Marcas que confían (solo celular; en desktop va en el Hero) */}
            <div className="lg:hidden max-w-7xl mx-auto px-4 sm:px-6 mb-10">
                <TrustedBrands />
            </div>

            {/* Header Marquee (CSS GPU-composited) */}
            <div className="relative overflow-hidden border-y border-white/10 py-5 bg-white/[0.015] mb-10">
                <div
                    className="flex w-max animate-marquee animate-marquee-pause whitespace-nowrap"
                    style={{ "--marquee-duration": "32s" } as CSSProperties}
                >
                    {[0, 1].map((copy) => (
                        <div key={copy} className="flex items-center gap-16 pr-16" aria-hidden={copy === 1}>
                            <span className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter">
                                SOLUCIONES 360°
                            </span>
                            <div className="w-2.5 h-2.5 bg-brand-blue rotate-45" />
                            <span className="text-2xl md:text-4xl font-black text-white/30 uppercase tracking-tighter">
                                CARTELERÍA COMERCIAL
                            </span>
                            <div className="w-2.5 h-2.5 bg-white/20 rotate-45" />
                            <span className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter">
                                PLOTEO INTEGRAL
                            </span>
                            <div className="w-2.5 h-2.5 bg-brand-blue rotate-45" />
                            <span className="text-2xl md:text-4xl font-black text-white/30 uppercase tracking-tighter">
                                MARQUESINAS & LED
                            </span>
                            <div className="w-2.5 h-2.5 bg-white/20 rotate-45" />
                            <span className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter">
                                GRAN FORMATO
                            </span>
                            <div className="w-2.5 h-2.5 bg-brand-blue rotate-45" />
                        </div>
                    ))}
                </div>
                <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-surface to-transparent z-10" />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-surface to-transparent z-10" />
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-black uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
                    Nuestra Red & Servicios
                </h2>

                <div aria-label="Elegir servicio" role="group" className="mt-5 flex flex-wrap gap-2 border-y border-white/15 py-4">
                    {services.map((service, index) => (
                        <button
                            key={service.id}
                            type="button"
                            aria-current={currentIndex === index ? "true" : undefined}
                            onFocus={pause}
                            onClick={() => chooseService(index)}
                            className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                                currentIndex === index
                                    ? "border-white bg-white text-brand-darker"
                                    : "border-white/25 text-white hover:bg-white/10"
                            }`}
                        >
                            <span aria-hidden="true" className="size-2 rounded-full" style={{ backgroundColor: service.accentColor }} />
                            {service.title}
                        </button>
                    ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
                    <p className="text-sm font-medium text-white/85" aria-live={isPlaying ? "off" : "polite"}>
                        Servicio {currentIndex + 1} de {services.length}
                    </p>
                    <div role="group" aria-label="Navegar entre servicios" className="flex flex-wrap items-center gap-2">
                        <button
                            type="button"
                            aria-label={isPlaying ? "Pausar avance de servicios" : "Reanudar avance de servicios"}
                            onClick={() => setIsPlaying(!isPlaying)}
                            className={`${controlClass} size-11 border border-white/30 text-white hover:bg-white/10 motion-reduce:hidden`}
                        >
                            {isPlaying ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
                        </button>
                        <button
                            type="button"
                            onFocus={pause}
                            onClick={() => chooseService(currentIndex - 1)}
                            className={`${controlClass} border border-white/30 text-white hover:bg-white/10`}
                        >
                            <ChevronLeft aria-hidden="true" className="size-4" />
                            Anterior
                        </button>
                        <button
                            type="button"
                            onFocus={pause}
                            onClick={() => chooseService(currentIndex + 1)}
                            className={`${controlClass} bg-white text-brand-darker hover:bg-neutral-200`}
                        >
                            Siguiente servicio
                            <ChevronRight aria-hidden="true" className="size-4" />
                        </button>
                    </div>
                </div>
            </div>

            <div
                ref={trackRef}
                onScroll={handleScroll}
                onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setIsHovered(true);
                }}
                onPointerLeave={() => setIsHovered(false)}
                onPointerDown={pause}
                onFocus={pause}
                onWheel={(event) => {
                    if (event.deltaX !== 0 || event.shiftKey) pause();
                }}
                className="scrollbar-hide relative flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 py-4 sm:px-8 lg:px-[max(2rem,calc((100vw-1280px)/2+2rem))]"
            >
                {services.map((service) => (
                    <PortfolioServiceCard
                        key={service.id}
                        service={service}
                        onOpenModal={() => {
                            pause();
                            setActiveModal(service);
                        }}
                    />
                ))}
            </div>

            {/* Bottom CTA Banner */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-surface-raised via-surface to-surface-raised p-8 sm:p-12 lg:p-14 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl"
                >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_50%,rgba(var(--brand-blue-rgb),0.18),transparent_65%)] pointer-events-none" />
                    <div className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-brand-blue/50 to-transparent pointer-events-none" />

                    <div className="relative z-10 text-center md:text-left">
                        <p className="text-white/50 text-xs uppercase tracking-widest font-bold mb-2 flex items-center justify-center md:justify-start gap-2">
                            <span className="w-2 h-2 rounded-full bg-brand-blue" />
                            ¿Listo para destacar tu negocio?
                        </p>
                        <h4 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tighter">
                            TU MARCA, NUESTRA CIUDAD
                        </h4>
                        <p className="text-white/60 text-sm mt-2 max-w-lg">
                            Consúltanos por disponibilidad de espacios publicitarios, cotizaciones a medida y proyectos especiales.
                        </p>
                    </div>

                    <a
                        href="#contacto"
                        className="group/cta relative z-10 px-8 sm:px-10 py-4 sm:py-5 bg-brand-blue text-white font-black uppercase tracking-widest text-xs sm:text-sm rounded-xl hover:bg-white hover:text-black transition-all duration-300 shadow-xl hover:shadow-[0_0_30px_rgba(var(--brand-blue-rgb),0.5)] active:scale-[0.98] shrink-0 flex items-center gap-3 cursor-pointer"
                    >
                        <span>HABLAR CON UN ASESOR</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
