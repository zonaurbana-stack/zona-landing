"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { AdSpot, LiveAdSpot } from "@/components/ui/LiveAdSpot";

const SPOT_DURATION = 5; // segundos por spot
const VIDEO_PLAYBACK_RATE = 0.9;

// Color del halo que la pantalla "tira" sobre el fondo, según el spot activo.
const GLOW: Record<AdSpot["kind"], string> = {
    photo: "rgba(255, 196, 140, 0.35)",
    brand: "rgba(220, 38, 38, 0.55)",
    stat: "rgba(220, 38, 38, 0.3)",
};

interface LiveAdScreenProps {
    activeFormats: number;
    href: string;
    video?: { src: string; poster: string; endCard: string };
}

export function LiveAdScreen({ activeFormats, href, video }: LiveAdScreenProps) {
    const reduceMotion = useReducedMotion();
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [showEndCard, setShowEndCard] = useState(false);
    const [ended, setEnded] = useState(false);
    const attemptedAutoplay = useRef(false);
    // IntersectionObserver devuelve false si está fuera de viewport o si un padre tiene display:none
    const isVisible = useInView(containerRef, { amount: 0.1 });
    const [index, setIndex] = useState(0);

    const spots = useMemo<AdSpot[]>(() => {
        const list: AdSpot[] = [
            { kind: "photo", image: "/via-publica/mono1.jpeg", kicker: "¿Lo viste?", headline: "Así funciona la vía pública." },
            { kind: "brand", kicker: "Espacio disponible", headline: ["Tu marca", "acá."] },
            { kind: "photo", image: "/via-publica/pantalla.webp", kicker: "Día y noche", headline: "Tu marca, las 24 horas." },
        ];
        if (activeFormats > 0) {
            list.splice(2, 0, { kind: "stat", value: activeFormats, label: "Formatos activos" });
        }
        return list;
    }, [activeFormats]);

    useEffect(() => {
        if (video || !isVisible) return;
        const timer = setInterval(() => setIndex((i) => (i + 1) % spots.length), SPOT_DURATION * 1000);
        return () => clearInterval(timer);
    }, [isVisible, spots.length, video]);

    useEffect(() => {
        const player = videoRef.current;
        if (!player) return;

        if (!isVisible) {
            player.pause();
        } else if (!reduceMotion && !attemptedAutoplay.current) {
            attemptedAutoplay.current = true;
            player.play().catch(() => {
                // Si el navegador bloquea el inicio automático, quedan disponibles los controles.
            });
        }
    }, [isVisible, reduceMotion, video]);

    const spot = spots[index % spots.length];

    return (
        <motion.div
            ref={containerRef}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduceMotion ? undefined : { y: -4 }}
            className="group relative block"
        >
            {/* Halo sobre el fondo */}
            <div
                aria-hidden
                className="absolute -inset-8 rounded-[3rem] blur-3xl pointer-events-none transition-colors duration-1000 transform-gpu"
                style={{ backgroundColor: GLOW[spot.kind], opacity: 0.55 }}
            />

            {/* Pantalla */}
            <div className="relative rounded-xl p-[3px] bg-gradient-to-b from-white/25 via-white/10 to-white/5 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)]">
                <div className={`@container relative overflow-hidden rounded-[9px] bg-black ${video ? "aspect-[9/16]" : "aspect-video"}`}>
                    {video && (
                        <button
                            type="button"
                            hidden={!ended && !showEndCard}
                            disabled={!ended}
                            aria-label="Volver a reproducir el video de Zona Urbana"
                            className="absolute inset-0 z-10 enabled:cursor-pointer disabled:pointer-events-none bg-black bg-contain bg-center bg-no-repeat"
                            style={{ backgroundImage: `url(${video.endCard})` }}
                            onClick={() => videoRef.current?.play().catch(() => setEnded(false))}
                        />
                    )}
                    {video ? (
                        <video
                            ref={videoRef}
                            src={video.src}
                            poster={video.poster}
                            onLoadedMetadata={({ currentTarget }) => {
                                currentTarget.defaultPlaybackRate = VIDEO_PLAYBACK_RATE;
                                currentTarget.playbackRate = VIDEO_PLAYBACK_RATE;
                            }}
                            className="block h-full w-full object-contain"
                            aria-label="Video de Zona Urbana"
                            controls={!ended}
                            onEnded={() => setEnded(true)}
                            onPlay={() => {
                                setEnded(false);
                                setShowEndCard(false);
                            }}
                            onTimeUpdate={({ currentTarget }) => {
                                // Cubrir el fundido a negro sin interrumpir el audio.
                                setShowEndCard(currentTarget.duration - currentTarget.currentTime <= 0.75);
                            }}
                            playsInline
                            muted
                            preload="none"
                        />
                    ) : (
                        <>
                            <AnimatePresence initial={false}>
                                <motion.div
                                    key={index}
                                    className="absolute inset-0 will-change-transform"
                                    initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.04 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    <LiveAdSpot spot={spot} duration={SPOT_DURATION} />
                                </motion.div>
                            </AnimatePresence>

                            {/* Progreso por spot, estilo stories (GPU scaleX en vez de width) */}
                            <div className="absolute top-[4cqw] left-[5cqw] right-[5cqw] flex gap-[1.2cqw] z-10">
                                {spots.map((_, i) => (
                                    <div key={i} className="h-[0.7cqw] min-h-[2px] flex-1 rounded-full bg-white/25 overflow-hidden">
                                        {i < index && <div className="h-full w-full bg-white" />}
                                        {i === index && isVisible && (
                                            <motion.div
                                                key={`${index}-${isVisible}`}
                                                className="h-full w-full bg-white origin-left will-change-transform"
                                                initial={{ scaleX: 0 }}
                                                animate={{ scaleX: 1 }}
                                                transition={{ duration: SPOT_DURATION, ease: "linear" }}
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Indicador en vivo */}
                            <div className="absolute top-[8cqw] right-[5cqw] z-10 flex items-center gap-[1.5cqw] rounded-full bg-black/45 backdrop-blur-sm px-[2.5cqw] py-[1cqw]">
                                <span className="relative flex h-[1.8cqw] w-[1.8cqw]">
                                    {isVisible && !reduceMotion && (
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75" />
                                    )}
                                    <span className="relative inline-flex h-full w-full rounded-full bg-brand-blue" />
                                </span>
                                <span className="text-[2.8cqw] font-semibold uppercase tracking-[0.2em] text-white/90">En vivo</span>
                            </div>

                            {/* Reflejo del vidrio */}
                            {isVisible && !reduceMotion && (
                                <motion.div
                                    aria-hidden
                                    className="absolute inset-y-0 -left-1/2 w-1/2 z-20 pointer-events-none bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-[-20deg] will-change-transform"
                                    animate={{ x: ["0%", "400%"] }}
                                    transition={{ duration: 1.6, ease: "easeInOut", repeat: Infinity, repeatDelay: 7 }}
                                />
                            )}
                            <div aria-hidden className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-br from-white/[0.07] via-transparent to-transparent" />
                        </>
                    )}
                </div>
            </div>

            {/* Estructura: poste que se pierde en el fondo */}
            <div aria-hidden className="mx-auto hidden h-24 w-[5px] bg-gradient-to-b from-white/25 via-white/10 to-transparent min-[110rem]:block" />
            {!video && <a className="absolute inset-0 z-30" href={href} aria-label="Este espacio puede ser tuyo — consultá disponibilidad" />}
        </motion.div>
    );
}
