"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    ArrowRight,
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    Eye,
    FileText,
    MapPin,
    Sparkles,
    X,
} from "lucide-react";
import { FormatTypeIcon } from "@/components/ui/FormatTypeIcon";
import styles from "./formatos.module.css";

export interface FormatShowcaseItem {
    type: string;
    code: string;
    label: string;
    count: number;
    photo: string;
    alt: string;
    tag: string;
    description: string;
    specs: string[];
    placement: string;
    isLed?: boolean;
}

interface FormatsShowcaseProps {
    items: FormatShowcaseItem[];
}

const TICKER_MESSAGES = [
    "Publicidad en vía pública",
    "Impacto visual 24/7",
    "Iluminación Frontlight & Backlight",
    "Accesos, rutas y avenidas principales",
    "Mobiliario urbano & gran formato",
    "Tu marca donde todos miran",
];

export function FormatsShowcase({ items }: FormatsShowcaseProps) {
    const reduceMotion = useReducedMotion();
    const [highlightedType, setHighlightedType] = useState<string | null>(null);
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const totalUnits = useMemo(
        () => items.reduce((acc, item) => acc + item.count, 0),
        [items]
    );

    const selectedItem =
        selectedIndex !== null ? items[selectedIndex] ?? null : null;

    const handleSignpostClick = useCallback((type: string) => {
        setHighlightedType(type);
        const target = document.getElementById(`formato-${type}`);
        if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }, []);

    useEffect(() => {
        if (!highlightedType) return;
        const timer = setTimeout(() => setHighlightedType(null), 2200);
        return () => clearTimeout(timer);
    }, [highlightedType]);

    // Teclado para el visor modal
    useEffect(() => {
        if (selectedIndex === null) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setSelectedIndex(null);
            } else if (event.key === "ArrowRight") {
                setSelectedIndex((prev) =>
                    prev === null ? null : (prev + 1) % items.length
                );
            } else if (event.key === "ArrowLeft") {
                setSelectedIndex((prev) =>
                    prev === null
                        ? null
                        : (prev - 1 + items.length) % items.length
                );
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [selectedIndex, items.length]);

    // Bloquea scroll del body con modal abierto
    useEffect(() => {
        if (selectedIndex === null) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previous;
        };
    }, [selectedIndex]);

    const getCardColumnClass = (index: number) => {
        if (index === 0) return styles.gridItemFeatured;
        if (index === 1 || index >= 4) return styles.gridItemCompact;
        return "";
    };

    return (
        <>
            {/* ==============================================================
                BARRA SUPERIOR COMPACTA + FILA DE CARTELES SEÑALIZADORES
               ============================================================== */}
            <header className={styles.topStrip}>
                <div aria-hidden="true" className={styles.heroGrid} />

                <div className={styles.container}>
                    <div className={styles.topBarHeader}>
                        <div className={styles.topTitleGroup}>
                            <h1 className={styles.compactTitle}>
                                FORMATOS<span className={styles.compactTitleDot}>.</span>
                            </h1>

                            <div className={styles.subtitleSign}>
                                <span className={styles.subtitleArrowBox} aria-hidden="true">
                                    <ArrowUpRight className="w-4 h-4" strokeWidth={2.6} />
                                </span>
                                <p className={styles.subtitleText}>
                                    Publicidad en vía pública
                                </p>
                                <span className={styles.chevrons} aria-hidden="true">
                                    <span>›</span>
                                    <span>›</span>
                                    <span>›</span>
                                </span>
                            </div>
                        </div>

                        <div className={styles.liveTelemetry}>
                            <span className={styles.liveDot} aria-hidden="true" />
                            <span>{totalUnits} UNIDADES EN CALLE</span>
                        </div>
                    </div>

                    {/* Fila horizontal de chapas señalizadoras */}
                    <nav aria-label="Ir directo al formato" className={styles.signRowWrap}>
                        <div className={styles.signRowLabel}>
                            <MapPin className="w-3.5 h-3.5 text-red-500" />
                            <span>Ir directo al formato</span>
                        </div>

                        <div className={styles.signRow}>
                            {items.map((item) => {
                                const isHighlighted = highlightedType === item.type;
                                return (
                                    <button
                                        key={item.type}
                                        type="button"
                                        onClick={() => handleSignpostClick(item.type)}
                                        className={`${styles.signBlade} ${
                                            isHighlighted ? styles.signBladeActive : ""
                                        }`}
                                    >
                                        <FormatTypeIcon
                                            type={item.type}
                                            className={styles.signBladeIcon}
                                            strokeWidth={2}
                                        />
                                        <span className={styles.signBladeName}>
                                            {item.label}
                                        </span>
                                        <span className={styles.signBladeCount}>
                                            {String(item.count).padStart(2, "0")}
                                        </span>
                                        <ArrowRight className={styles.signBladeArrow} />
                                    </button>
                                );
                            })}
                        </div>
                    </nav>
                </div>
            </header>

            {/* ==============================================================
                MARQUESINA VIAL SEPARADORA
               ============================================================== */}
            <div className={styles.tickerWrap} aria-hidden="true">
                <div className={styles.tickerTrack}>
                    {[...TICKER_MESSAGES, ...TICKER_MESSAGES].map((msg, idx) => (
                        <span key={`${msg}-${idx}`} className={styles.tickerItem}>
                            <span className={styles.tickerAccent}>↗</span>
                            <span>{msg}</span>
                        </span>
                    ))}
                </div>
            </div>

            {/* ==============================================================
                GALERÍA — FORMATOS DIRECTO
               ============================================================== */}
            <section className={styles.gallerySection} aria-label="Formatos disponibles">
                <div className={styles.container}>
                    <ul className={styles.grid}>
                        {items.map((item, index) => {
                            const isHighlighted = highlightedType === item.type;
                            const isSecondHero = index === 1;
                            const colClass = getCardColumnClass(index);

                            return (
                                <motion.li
                                    key={item.type}
                                    id={`formato-${item.type}`}
                                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.12 }}
                                    transition={{
                                        duration: 0.45,
                                        delay: Math.min(index * 0.05, 0.25),
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className={`${styles.gridItem} ${colClass} ${
                                        isSecondHero ? styles.gridItemSecond : ""
                                    }`}
                                >
                                    <article
                                        role="button"
                                        tabIndex={0}
                                        aria-label={`Ver detalle de ${item.label} (${item.count} ${
                                            item.count === 1 ? "unidad" : "unidades"
                                        })`}
                                        onClick={() => setSelectedIndex(index)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter" || e.key === " ") {
                                                e.preventDefault();
                                                setSelectedIndex(index);
                                            }
                                        }}
                                        className={`${styles.billboardCard} ${
                                            isHighlighted
                                                ? styles.billboardCardHighlighted
                                                : ""
                                        }`}
                                    >
                                        {/* Reflectores superiores que se encienden al pasar el mouse */}
                                        <div aria-hidden="true" className={styles.cardSpotlights}>
                                            <span className={styles.cardLamp} />
                                            <span className={styles.cardLamp} />
                                            {index === 0 && <span className={styles.cardLamp} />}
                                        </div>

                                        <div className={styles.cardShell}>
                                            {/* Placa metálica identificatoria */}
                                            <div className={styles.cardTopPlate}>
                                                <div className={styles.cardCodeGroup}>
                                                    <span className={styles.cardCode}>
                                                        {item.code}
                                                    </span>
                                                    <span className={styles.cardCategoryTag}>
                                                        {item.tag}
                                                    </span>
                                                </div>
                                                <div className={styles.cardUnitPlate}>
                                                    {item.count}{" "}
                                                    <span>
                                                        {item.count === 1 ? "unidad" : "unidades"}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Paño publicitario */}
                                            <div className={styles.cardMedia}>
                                                <Image
                                                    src={item.photo}
                                                    alt={item.alt}
                                                    fill
                                                    sizes={
                                                        index === 0
                                                            ? "(max-width: 700px) 100vw, 66vw"
                                                            : "(max-width: 700px) 100vw, 45vw"
                                                    }
                                                    priority={index === 0}
                                                    className={styles.cardPhoto}
                                                />
                                                {item.isLed && (
                                                    <div
                                                        aria-hidden="true"
                                                        className={styles.ledMatrixOverlay}
                                                    />
                                                )}
                                                <div
                                                    aria-hidden="true"
                                                    className={styles.cardLightWash}
                                                />
                                                <div
                                                    aria-hidden="true"
                                                    className={styles.cardSheen}
                                                />
                                                <div
                                                    aria-hidden="true"
                                                    className={styles.cardVignette}
                                                />
                                                <span className={styles.cardInspectPill}>
                                                    <Eye className="w-3.5 h-3.5" />
                                                    <span>Ver formato</span>
                                                </span>
                                            </div>

                                            {/* Pie señalizador del cartel */}
                                            <div className={styles.cardCaption}>
                                                <div>
                                                    <div className={styles.cardTitleRow}>
                                                        <h2 className={styles.cardTitle}>
                                                            {item.label}
                                                        </h2>
                                                        <span
                                                            aria-hidden="true"
                                                            className={styles.cardArrowBadge}
                                                        >
                                                            <ArrowUpRight className="w-4 h-4" />
                                                        </span>
                                                    </div>
                                                    <p className={styles.cardDesc}>
                                                        {item.description}
                                                    </p>
                                                </div>

                                                <div className={styles.cardSpecs}>
                                                    {item.specs.map((spec) => (
                                                        <span
                                                            key={spec}
                                                            className={styles.cardSpecChip}
                                                        >
                                                            <Sparkles className="w-3 h-3 text-red-500" />
                                                            {spec}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Soportes inferiores de la estructura */}
                                        <div aria-hidden="true" className={styles.cardBaseMount}>
                                            <span />
                                            <span />
                                        </div>
                                    </article>
                                </motion.li>
                            );
                        })}
                    </ul>
                </div>
            </section>

            {/* ==============================================================
                CARTEL DE CIERRE — PRÓXIMA SALIDA
               ============================================================== */}
            <section className={styles.closingSection}>
                <div className={styles.container}>
                    <div className={styles.closingBoard}>
                        <div className={styles.closingBoardInner}>
                            <span aria-hidden="true" className={`${styles.rivet} ${styles.rivetTL}`} />
                            <span aria-hidden="true" className={`${styles.rivet} ${styles.rivetTR}`} />
                            <span aria-hidden="true" className={`${styles.rivet} ${styles.rivetBL}`} />
                            <span aria-hidden="true" className={`${styles.rivet} ${styles.rivetBR}`} />

                            <div className={styles.closingLeft}>
                                <span className={styles.closingTag}>
                                    PRÓXIMA SALIDA · ZONA URBANA
                                </span>
                                <h2 className={styles.closingTitle}>
                                    ¿Armamos tu circuito en vía pública?
                                </h2>
                                <p className={styles.closingText}>
                                    Combinamos refugios, cartelería, columnas y pantallas según tu
                                    zona objetivo para maximizar el alcance real de tu campaña.
                                </p>
                            </div>

                            <div className={styles.closingActions}>
                                <Link href="/#mapa" className={styles.exitCta}>
                                    <span>Explorar mapa</span>
                                    <ArrowUpRight className="w-5 h-5" strokeWidth={2.5} />
                                </Link>
                                <Link href="/#contacto" className={styles.secondaryCta}>
                                    <FileText className="w-5 h-5" />
                                    <span>Cotizar</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==============================================================
                MODAL — FICHA DETALLADA DEL FORMATO
               ============================================================== */}
            <AnimatePresence>
                {selectedItem && (
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="modal-format-title"
                        className={styles.modalBackdrop}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedIndex(null)}
                    >
                        <motion.div
                            className={styles.modalDialog}
                            initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 16 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: 12 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                type="button"
                                aria-label="Cerrar ficha"
                                className={styles.modalClose}
                                onClick={() => setSelectedIndex(null)}
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className={styles.modalInner}>
                                <div className={styles.modalMedia}>
                                    <Image
                                        src={selectedItem.photo}
                                        alt={selectedItem.alt}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 55vw"
                                        className="object-cover"
                                    />
                                </div>

                                <div className={styles.modalBody}>
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-2.5 flex-wrap">
                                            <span className={styles.cardCode}>
                                                {selectedItem.code}
                                            </span>
                                            <span className={styles.cardCategoryTag}>
                                                {selectedItem.tag}
                                            </span>
                                        </div>

                                        <div>
                                            <h3
                                                id="modal-format-title"
                                                className={styles.cardTitle}
                                            >
                                                {selectedItem.label}
                                            </h3>
                                            <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                                                {selectedItem.description}
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3 pt-1">
                                            <div className="rounded-lg bg-white/[0.04] border border-white/10 p-3">
                                                <p className="text-[10px] uppercase tracking-widest text-zinc-400">
                                                    Disponibles en red
                                                </p>
                                                <p className="mt-1 text-2xl font-bold text-white">
                                                    {selectedItem.count}{" "}
                                                    <span className="text-xs font-normal text-zinc-400">
                                                        {selectedItem.count === 1
                                                            ? "unidad"
                                                            : "unidades"}
                                                    </span>
                                                </p>
                                            </div>
                                            <div className="rounded-lg bg-white/[0.04] border border-white/10 p-3">
                                                <p className="text-[10px] uppercase tracking-widest text-zinc-400">
                                                    Entorno ideal
                                                </p>
                                                <p className="mt-1 text-xs font-semibold text-zinc-200 leading-snug">
                                                    {selectedItem.placement}
                                                </p>
                                            </div>
                                        </div>

                                        <div className={styles.cardSpecs}>
                                            {selectedItem.specs.map((spec) => (
                                                <span
                                                    key={spec}
                                                    className={styles.cardSpecChip}
                                                >
                                                    <Sparkles className="w-3 h-3 text-red-500" />
                                                    {spec}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <Link
                                            href="/#contacto"
                                            onClick={() => setSelectedIndex(null)}
                                            className={`${styles.exitCta} w-full justify-center`}
                                        >
                                            <FileText className="w-4 h-4" />
                                            <span>Cotizar este formato</span>
                                        </Link>
                                        <Link
                                            href="/#mapa"
                                            onClick={() => setSelectedIndex(null)}
                                            className={`${styles.secondaryCta} w-full justify-center`}
                                        >
                                            <span>Ver en mapa de cobertura</span>
                                            <ArrowUpRight className="w-4 h-4" />
                                        </Link>

                                        {items.length > 1 && (
                                            <div className={styles.modalNavRow}>
                                                <button
                                                    type="button"
                                                    className={styles.modalNavBtn}
                                                    onClick={() =>
                                                        setSelectedIndex((prev) =>
                                                            prev === null
                                                                ? null
                                                                : (prev - 1 + items.length) %
                                                                  items.length
                                                        )
                                                    }
                                                >
                                                    <ChevronLeft className="w-4 h-4" />
                                                    <span>Anterior</span>
                                                </button>
                                                <span className="text-xs font-mono text-zinc-400">
                                                    {(selectedIndex ?? 0) + 1} / {items.length}
                                                </span>
                                                <button
                                                    type="button"
                                                    className={styles.modalNavBtn}
                                                    onClick={() =>
                                                        setSelectedIndex((prev) =>
                                                            prev === null
                                                                ? null
                                                                : (prev + 1) % items.length
                                                        )
                                                    }
                                                >
                                                    <span>Siguiente</span>
                                                    <ChevronRight className="w-4 h-4" />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
