"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Minus, Presentation, Play, Plus, Printer } from "lucide-react";
import { WorksModal } from "@/components/ui/WorksModal";
import { TrustedBrands } from "@/components/ui/TrustedBrands";
import { portfolioWorks } from "./portfolioWorks";

const categories = ["Vía pública", "Producción"] as const;
const batchSize = 12;

export function Portfolio() {
    const [category, setCategory] = useState<keyof typeof portfolioWorks>(categories[0]);
    const [expanded, setExpanded] = useState(false);
    const [selected, setSelected] = useState<number | null>(null);
    const works = portfolioWorks[category];
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const grid = gridRef.current;
        if (!grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        // Observe only the initial batch so filters and “Ver más” stay immediate.
        const observer = new IntersectionObserver(entries => {
            let order = 0;
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                observer.unobserve(entry.target);
                const { left, width, bottom } = entry.boundingClientRect;
                if (bottom <= 0 || entry.target.matches(":focus-visible")) continue;

                const offset = left + width / 2 - window.innerWidth / 2;
                const direction = Math.abs(offset) < 12 ? (order % 2 ? 1 : -1) : Math.sign(offset);
                const distance = Math.min(window.innerWidth * 0.16, 160);
                entry.target.animate([
                    { opacity: 0, transform: `translateX(${direction * distance}px)` },
                    { opacity: 1, transform: "translateX(0)" },
                ], {
                    duration: 850,
                    delay: Math.min(order++ * 60, 240),
                    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                    fill: "backwards",
                });
            }
        });
        for (const tile of Array.from(grid.children)) observer.observe(tile);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="portfolio" className="relative scroll-mt-24 overflow-hidden bg-surface pt-8 pb-12 sm:pb-16">
            <div className="lg:hidden max-w-7xl mx-auto px-4 sm:px-6 mb-10">
                <TrustedBrands />
            </div>
            <p className="mb-8 px-4 text-center font-display text-xl font-bold italic leading-tight tracking-tight text-balance text-white/65 sm:text-2xl lg:text-3xl">
                Más de 15 años haciendo que <span className="whitespace-nowrap font-black text-white/90">te vean bien.</span>
            </p>
            <div className="px-2 sm:px-4 lg:px-6">
                <div className="mb-6 flex flex-col items-center justify-between gap-5 lg:flex-row">
                    <h2 className="w-full max-w-[40rem] rounded-md bg-[#cf1924] p-1 shadow-[0_3px_0_#82121a,0_6px_12px_#0003] lg:w-[43vw]">
                        <span className="flex items-center gap-2 rounded-[3px] border-2 border-white/85 px-2 py-3 before:size-1 before:shrink-0 before:rounded-full before:bg-white after:size-1 after:shrink-0 after:rounded-full after:bg-white sm:gap-4 sm:px-4 sm:py-4">
                            <Image src="/nuestros-trabajos.svg" alt="Nuestros trabajos" width={1480} height={56}
                                className="min-w-0 flex-1 scale-y-125" />
                        </span>
                    </h2>
                    <div role="group" aria-label="Categoría de trabajos"
                        className="grid w-full max-w-[32rem] grid-cols-2 gap-1 rounded-xl border border-white/20 bg-[#202329] p-1 shadow-inner lg:w-auto">
                        {categories.map(name => (
                            <button key={name} aria-pressed={category === name}
                                onClick={() => {
                                    if (category === name) return;
                                    setCategory(name);
                                    setExpanded(false);
                                }}
                                className="group flex min-h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg px-1 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-pressed:bg-white aria-pressed:text-[#202329] sm:px-4 xl:min-h-12 xl:px-5 xl:text-base">
                                {name === "Producción" ? (
                                    <Printer aria-hidden className="size-4 group-aria-pressed:text-[#cf1924] xl:size-5" />
                                ) : (
                                    <Presentation aria-hidden className="size-4 group-aria-pressed:text-[#cf1924] xl:size-5" />
                                )}
                                {name}
                            </button>
                        ))}
                    </div>
                </div>
                <div ref={gridRef} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 lg:grid-flow-dense lg:auto-rows-[min(12.5vw,265px)]">
                    {(expanded ? works : works.slice(0, batchSize)).map((work, index) => {
                        const slot = index % 12;
                        const mobileWide = index % 3 === 0;
                        const shortBatch = works.length - (index - slot) === 6;
                        const featured = !shortBatch && (slot === 0 || slot === 5);
                        const desktopWide = shortBatch ? slot === 0 || slot === 5 : featured || slot >= 10;
                        return (
                            <button key={work.src} onClick={() => setSelected(index)}
                                aria-label={`${work.video ? "Reproducir" : "Ampliar"} ${category} ${index + 1}`}
                                className={`group relative cursor-zoom-in overflow-hidden bg-black/20 focus-visible:outline-2 focus-visible:outline-white
                                    aspect-video lg:aspect-auto
                                    ${mobileWide ? "col-span-2" : ""}
                                    ${index % 6 === 0 ? "sm:col-span-2 sm:row-span-2 sm:aspect-auto" : "sm:col-span-1"}
                                    ${desktopWide ? "lg:col-span-2" : "lg:col-span-1"}
                                    ${featured && slot === 5 ? "lg:col-start-3" : ""}
                                    ${featured ? "lg:row-span-2" : "lg:row-span-1"}`}>
                                <Image fill src={work.src} alt={`${category} ${index + 1}`}
                                    sizes={`(min-width: 1024px) ${desktopWide ? 50 : 25}vw, (min-width: 640px) ${index % 6 === 0 ? 66 : 33}vw, ${mobileWide ? 100 : 50}vw`}
                                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                                {work.video && <Play className="absolute inset-0 m-auto size-14 rounded-full bg-black/60 p-4 text-white" />}
                            </button>
                        );
                    })}
                </div>
                {works.length > batchSize && (
                    <button aria-expanded={expanded}
                        onClick={({ currentTarget }) => {
                            setExpanded(!expanded);
                            if (expanded) {
                                requestAnimationFrame(() => currentTarget.scrollIntoView({ block: "center", behavior: "instant" }));
                            }
                        }}
                        className="mx-auto mt-8 flex cursor-pointer items-center gap-3 rounded-full border border-white/40 px-6 py-3 text-sm font-bold text-white hover:bg-white/10">
                        {expanded ? <Minus size={18} /> : <Plus size={18} />}
                        {expanded ? "Ver menos" : "Ver más trabajos"}
                    </button>
                )}
            </div>
            {selected !== null && (
                <WorksModal works={works} title={category} initialIndex={selected} onClose={() => setSelected(null)} />
            )}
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
