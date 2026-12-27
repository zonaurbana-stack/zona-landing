"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Eye, Sparkles, MapPin, TrendingUp } from "lucide-react";
import { worksImages } from "@/components/ui/WorksModal";

export const services = [
    {
        id: "01",
        category: "Publicidad Vial",
        title: "Vía Pública & LED",
        desc: "Grandes formatos estratégicos y pantallas LED de gran escala en los principales accesos, rutas y autopistas de mayor circulación.",
        image: "/via-publica/mono4.jpeg",
        accentColor: "#2563eb",
        stats: [{ label: "Ubicaciones", value: "+120" }, { label: "Impacto", value: "Masivo" }],
        features: [
            "Monopostes y Pantallas LED de Alta Resolución",
            "Posiciones Estratégicas en Accesos y Rutas Clave",
            "Exposición Continua 24/7 de Máxima Visibilidad"
        ]
    },
    {
        id: "02",
        category: "Digital & Dinámico",
        title: "Negocios & Ploteos",
        desc: "Marquesinas, cartelería comercial, letras corpóreas 3D y ploteos integrales de locales y flotas para potenciar la identidad de tu marca.",
        image: "/negocios-ploteos/sancor.jpeg",
        accentColor: "#8b5cf6",
        stats: [{ label: "Locales", value: "300+" }, { label: "Calidad", value: "Premium" }],
        features: [
            "Marquesinas Comerciales y Renovación de Fachadas",
            "Letras Corpóreas 3D con Iluminación LED Front/Backlight",
            "Ploteos Integrales para Vidrieras y Vehículos Comerciales"
        ]
    },
    {
        id: "03",
        category: "Señalética & Fachadas",
        title: "Arquitectura Comercial",
        desc: "Identidad corporativa aplicada a fachadas, tótems de ingreso y sistemas de señalización inteligente para grandes superficies.",
        image: "/senaletica/ca.jpeg",
        accentColor: "#10b981",
        stats: [{ label: "Proyectos", value: "+80" }, { label: "Diseño", value: "360°" }],
        features: [
            "Sistemas de Señalética Integral Interior y Exterior",
            "Montajes Estructurales y Colocación Segura en Altura",
            "Materiales Nobles Resistentes a la Intemperie"
        ]
    },
    {
        id: "04",
        category: "Impresión & Formato",
        title: "Mobiliario Urbano",
        desc: "Impresión digital de alta fidelidad para gigantografías, lonas de gran formato, banners y piezas gráficas especiales.",
        image: "/impresion/arqui1.jpeg",
        accentColor: "#ef4444",
        stats: [{ label: "m² Mes", value: "5000+" }, { label: "Resolución", value: "Ultra HD" }],
        features: [
            "Gigantografías en Lonas Frontlight y Backlight",
            "Tecnología de Impresión UV de Larga Durabilidad",
            "Confección, Soldadura y Terminaciones Reforzadas"
        ]
    }
];

export function PortfolioServiceCard({
    service,
    onOpenModal
}: {
    service: typeof services[0];
    onOpenModal: () => void;
}) {
    const reduceMotion = useReducedMotion();
    const cardRef = useRef<HTMLDivElement>(null);
    const rectRef = useRef<DOMRect | null>(null);

    // Smooth tilt effect (cachea rect en mouseenter para evitar reflows en mousemove)
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const smoothMouseX = useSpring(mouseX, { stiffness: 150, damping: 22 });
    const smoothMouseY = useSpring(mouseY, { stiffness: 150, damping: 22 });
    const rotateX = useTransform(smoothMouseY, [-200, 200], [3.5, -3.5]);
    const rotateY = useTransform(smoothMouseX, [-200, 200], [-3.5, 3.5]);

    const handleMouseEnter = () => {
        if (reduceMotion || !cardRef.current) return;
        rectRef.current = cardRef.current.getBoundingClientRect();
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (reduceMotion) return;
        const rect = rectRef.current ?? cardRef.current?.getBoundingClientRect();
        if (!rect) return;
        mouseX.set(e.clientX - rect.left - rect.width / 2);
        mouseY.set(e.clientY - rect.top - rect.height / 2);
    };

    const handleMouseLeave = () => {
        rectRef.current = null;
        mouseX.set(0);
        mouseY.set(0);
    };

    const imageCount = worksImages[service.id]?.length || 0;

    return (
        <div
            ref={cardRef}
            onMouseEnter={handleMouseEnter}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="group relative w-[88vw] sm:w-[80vw] lg:w-[75vw] max-w-[1050px] shrink-0 snap-center rounded-3xl border border-white/10 bg-gradient-to-b from-surface-raised/95 via-surface-raised/90 to-surface p-3 sm:p-5 md:p-6 shadow-2xl transition-[border-color,box-shadow] duration-500 hover:border-white/20"
        >
            {/* Línea luminosa superior con acento de la unidad */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                    background: `linear-gradient(90deg, transparent, ${service.accentColor}, transparent)`
                }}
            />

            {/* Ambient Background Aura */}
            <div
                aria-hidden="true"
                className="absolute -inset-0.5 rounded-3xl opacity-0 group-hover:opacity-15 blur-2xl transition-opacity duration-500 pointer-events-none -z-10 transform-gpu"
                style={{ backgroundColor: service.accentColor }}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                {/* Image Column */}
                <motion.div
                    style={reduceMotion ? undefined : { transformPerspective: 1000, rotateX, rotateY }}
                    onClick={onOpenModal}
                    className="lg:col-span-7 relative min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-2xl overflow-hidden cursor-pointer group/img select-none will-change-transform"
                >
                    {/* Background Image */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover/img:scale-105 group-hover:scale-105"
                    />

                    {/* Gradient overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/20" />
                    <div
                        className="absolute inset-0 opacity-0 group-hover/img:opacity-100 transition-opacity duration-500"
                        style={{
                            background: `radial-gradient(circle at center, ${service.accentColor}25 0%, transparent 75%)`
                        }}
                    />

                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white text-xs font-bold tracking-wider uppercase shadow-xl">
                            <span
                                className="w-2 h-2 rounded-full animate-pulse"
                                style={{ backgroundColor: service.accentColor }}
                            />
                            <span>{service.category}</span>
                        </div>

                        <div className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white/80 font-mono text-xs font-bold tracking-wider shadow-xl">
                            {service.id} <span className="text-white/30">/ 04</span>
                        </div>
                    </div>

                    {/* Center hover indicator */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-all duration-300 pointer-events-none z-10">
                        <div className="px-5 py-2.5 rounded-full bg-black/80 backdrop-blur-md border border-white/25 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2.5 shadow-2xl scale-90 group-hover/img:scale-100 transition-transform duration-300">
                            <Eye className="w-4 h-4" style={{ color: service.accentColor }} />
                            <span>Ver Trabajos ({imageCount} fotos)</span>
                        </div>
                    </div>

                    {/* Floating Bottom Stats */}
                    <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center gap-3">
                        {service.stats.map((s, i) => (
                            <div
                                key={s.label}
                                className="flex items-center gap-3 px-4 py-2 rounded-xl bg-black/75 backdrop-blur-md border border-white/15 shadow-xl transition-all duration-300 hover:border-white/30 hover:scale-105"
                            >
                                <div
                                    className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                                    style={{
                                        backgroundColor: `${service.accentColor}25`,
                                        color: service.accentColor
                                    }}
                                >
                                    {i === 0 ? <MapPin className="w-3.5 h-3.5" /> : <TrendingUp className="w-3.5 h-3.5" />}
                                </div>
                                <div>
                                    <p className="text-base font-black text-white leading-none tracking-tight">
                                        {s.value}
                                    </p>
                                    <p className="text-[9px] uppercase font-bold tracking-wider text-white/50 mt-0.5">
                                        {s.label}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Text & Content Column */}
                <div className="lg:col-span-5 flex flex-col justify-between p-3 sm:p-5 lg:p-6">
                    <div className="space-y-4 sm:space-y-5">
                        {/* Category badge */}
                        <div className="flex items-center gap-2.5">
                            <span
                                className="h-1.5 w-6 rounded-full"
                                style={{ backgroundColor: service.accentColor }}
                            />
                            <span
                                className="text-xs font-extrabold uppercase tracking-[0.25em]"
                                style={{ color: service.accentColor }}
                            >
                                {service.category}
                            </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white uppercase tracking-tight leading-tight">
                            {service.title}
                        </h3>

                        {/* Description */}
                        <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed">
                            {service.desc}
                        </p>

                        {/* Feature Highlights */}
                        <div className="pt-1 space-y-2.5">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 flex items-center gap-2">
                                <Sparkles className="w-3 h-3" style={{ color: service.accentColor }} />
                                Características Clave
                            </p>
                            <div className="space-y-2">
                                {service.features.map((feat) => (
                                    <div
                                        key={feat}
                                        className="flex items-start gap-2.5 text-xs text-neutral-300 font-medium"
                                    >
                                        <div
                                            className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5"
                                            style={{ backgroundColor: service.accentColor }}
                                        />
                                        <span>{feat}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Bottom CTA Button */}
                    <div className="pt-6 mt-4 border-t border-white/10 flex items-center justify-between gap-4">
                        <motion.button
                            whileHover={{ scale: 1.02, x: 3 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={onOpenModal}
                            className="group/btn inline-flex items-center gap-3 px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-white transition-all duration-300 cursor-pointer shadow-lg"
                            style={{
                                backgroundColor: `${service.accentColor}20`,
                                border: `1px solid ${service.accentColor}50`
                            }}
                        >
                            <span>Ver Trabajos</span>
                            <div
                                className="w-5 h-5 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                                style={{ backgroundColor: `${service.accentColor}30` }}
                            >
                                <ArrowUpRight className="w-3 h-3" style={{ color: service.accentColor }} />
                            </div>
                        </motion.button>

                        <div className="text-white/40 text-xs font-mono">
                            <span>{imageCount} fotos</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
