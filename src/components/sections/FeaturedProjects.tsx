"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
    ArrowRight,
    Camera,
    ChevronLeft,
    ChevronRight,
    Film,
    MapPin,
    Maximize2,
    Play,
    X,
} from "lucide-react";
import {
    extractYouTubeId,
    type FeaturedProject,
    type MediaShowcaseItem,
} from "@/lib/media-showcase";
import { cn } from "@/lib/utils";

interface FeaturedProjectsProps {
    projects: FeaturedProject[];
}

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
    const [activeGallery, setActiveGallery] = useState<{
        items: MediaShowcaseItem[];
        index: number;
    } | null>(null);

    const selectedItem = activeGallery
        ? activeGallery.items[activeGallery.index] ?? null
        : null;

    const handleNext = useCallback(() => {
        setActiveGallery((prev) => {
            if (!prev || prev.items.length === 0) return prev;
            return { ...prev, index: (prev.index + 1) % prev.items.length };
        });
    }, []);

    const handlePrev = useCallback(() => {
        setActiveGallery((prev) => {
            if (!prev || prev.items.length === 0) return prev;
            return {
                ...prev,
                index: (prev.index - 1 + prev.items.length) % prev.items.length,
            };
        });
    }, []);

    useEffect(() => {
        if (!activeGallery) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setActiveGallery(null);
            if (event.key === "ArrowRight") handleNext();
            if (event.key === "ArrowLeft") handlePrev();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [activeGallery, handleNext, handlePrev]);

    return (
        <section className="py-12 md:py-16 bg-brand-darker border-b border-white/10">
            <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="max-w-2xl space-y-3">
                    <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-brand-blue">
                        <span className="w-6 h-px bg-brand-blue" />
                        Proyectos Destacados
                    </span>
                    <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white">
                        Así trabajamos en cada proyecto
                    </h2>
                    <p className="text-neutral-300 text-base md:text-lg leading-relaxed">
                        Casos reales ejecutados de principio a fin, con registro en fotos y
                        videos de cada obra.
                    </p>
                </div>

                <div className="space-y-12">
                    {projects.map((project, projectIdx) => {
                        const photos = project.media
                            .filter((item) => item.type === "photo")
                            .slice(0, 4);
                        const featuredVideo = project.media.find(
                            (item) => item.type === "video"
                        );

                        const openMediaItem = (targetId: string) => {
                            const index = project.media.findIndex(
                                (item) => item.id === targetId
                            );
                            setActiveGallery({
                                items: project.media,
                                index: index >= 0 ? index : 0,
                            });
                        };

                        return (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.4, delay: projectIdx * 0.08 }}
                            className="rounded-3xl border border-white/10 bg-surface-raised/85 p-5 md:p-7 shadow-2xl space-y-6"
                        >
                            {/* Header del Proyecto */}
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
                                <div className="space-y-2 max-w-2xl">
                                    <div className="flex flex-wrap items-center gap-3">
                                        <span className="px-3 py-1 rounded-full bg-brand-blue/15 border border-brand-blue/30 text-[11px] font-bold uppercase tracking-widest text-brand-blue">
                                            {project.tag}
                                        </span>
                                        <span className="inline-flex items-center gap-1.5 text-xs text-neutral-400">
                                            <MapPin className="w-3.5 h-3.5 text-brand-blue" />
                                            {project.location}
                                        </span>
                                    </div>
                                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white">
                                        {project.title}
                                    </h3>
                                    <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                                        {project.description}
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-3 shrink-0">
                                    <span className="text-xs font-semibold text-neutral-400">
                                        {project.media.length}{" "}
                                        {project.media.length === 1 ? "archivo" : "archivos"}
                                    </span>
                                    <Link
                                        href={`/asi-trabajamos/${project.id}`}
                                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-blue hover:bg-brand-blue/90 text-white text-xs sm:text-sm font-semibold transition-all shadow-lg shadow-brand-blue/20"
                                    >
                                        <span>Ver todo</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>

                            {/* 4 Fotos (2 arriba y 2 abajo) + Video Vertical 9:16 */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                                {/* Columna Izquierda: 4 fotos iguales (2x2) */}
                                <div
                                    className={cn(
                                        "grid grid-cols-1 sm:grid-cols-2 gap-4",
                                        featuredVideo
                                            ? "lg:col-span-8"
                                            : "lg:col-span-12 sm:grid-cols-4"
                                    )}
                                >
                                    {photos.map((item) => (
                                        <div
                                            key={item.id}
                                            onClick={() => openMediaItem(item.id)}
                                            className="group rounded-2xl overflow-hidden border border-white/10 bg-surface-sunken hover:border-brand-blue/40 transition-all cursor-pointer flex flex-col h-full"
                                        >
                                            <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                                                <Image
                                                    src={item.src}
                                                    alt={item.title}
                                                    fill
                                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                                />
                                                <div className="pointer-events-none absolute inset-x-0 top-0 p-3 flex items-center justify-between bg-gradient-to-b from-black/65 to-transparent">
                                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-wider text-white">
                                                        <Camera className="w-3 h-3 text-brand-blue" />
                                                        Foto
                                                    </span>
                                                    <button
                                                        type="button"
                                                        aria-label={`Ampliar ${item.title}`}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            openMediaItem(item.id);
                                                        }}
                                                        className="pointer-events-auto w-7 h-7 rounded-full bg-black/70 hover:bg-brand-blue border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                                                    >
                                                        <Maximize2 className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="p-4 space-y-1 flex-1">
                                                <h4 className="text-base font-display font-bold text-white group-hover:text-brand-blue transition-colors">
                                                    {item.title}
                                                </h4>
                                                <p className="text-xs text-neutral-300 leading-relaxed">
                                                    {item.caption}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Columna Derecha: Video Vertical 9:16 */}
                                {featuredVideo && (() => {
                                    const youtubeId = extractYouTubeId(featuredVideo.src);
                                    const isLiveYoutube = Boolean(
                                        youtubeId && !featuredVideo.isVideoSlot
                                    );
                                    const previewSrc =
                                        featuredVideo.poster ??
                                        (youtubeId
                                            ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`
                                            : undefined);

                                    return (
                                        <div className="lg:col-span-4 flex flex-col justify-center">
                                            <div
                                                onClick={() => openMediaItem(featuredVideo.id)}
                                                className="group rounded-2xl overflow-hidden border border-white/10 bg-surface-sunken hover:border-brand-blue/40 transition-all cursor-pointer flex flex-col w-full max-w-[340px] mx-auto lg:max-w-none h-full"
                                            >
                                                <div className="relative aspect-[9/16] lg:aspect-auto lg:flex-1 lg:min-h-[420px] w-full overflow-hidden bg-black">
                                                    {isLiveYoutube && youtubeId ? (
                                                        <iframe
                                                            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&playsinline=1&controls=1&rel=0&modestbranding=1`}
                                                            title={featuredVideo.title}
                                                            loading="lazy"
                                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                            allowFullScreen
                                                            className="w-full h-full border-0"
                                                        />
                                                    ) : (
                                                        <>
                                                            {previewSrc && (
                                                                <Image
                                                                    src={previewSrc}
                                                                    alt={featuredVideo.title}
                                                                    fill
                                                                    sizes="(max-width: 1024px) 100vw, 28vw"
                                                                    className="object-cover brightness-80 transition-transform duration-500 group-hover:scale-105"
                                                                />
                                                            )}
                                                            <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center bg-black/25">
                                                                <div className="w-12 h-12 rounded-full bg-brand-blue/95 text-white flex items-center justify-center shadow-lg shadow-brand-blue/40 group-hover:scale-110 transition-transform">
                                                                    <Play className="w-5 h-5 ml-0.5 fill-current" />
                                                                </div>
                                                                <span className="mt-2.5 px-2.5 py-0.5 rounded-full bg-black/75 border border-white/15 text-[10px] font-bold uppercase tracking-wider text-neutral-200">
                                                                    Listo para YouTube (9:16)
                                                                </span>
                                                            </div>
                                                        </>
                                                    )}

                                                    <div className="pointer-events-none absolute inset-x-0 top-0 p-3 flex items-center justify-between bg-gradient-to-b from-black/65 to-transparent">
                                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-wider text-white">
                                                            <Film className="w-3 h-3 text-brand-blue" />
                                                            Video
                                                        </span>
                                                        <button
                                                            type="button"
                                                            aria-label={`Ampliar ${featuredVideo.title}`}
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                openMediaItem(featuredVideo.id);
                                                            }}
                                                            className="pointer-events-auto w-7 h-7 rounded-full bg-black/70 hover:bg-brand-blue border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                                                        >
                                                            <Maximize2 className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                </div>

                                                <div className="p-4 space-y-1">
                                                    <h4 className="text-base font-display font-bold text-white group-hover:text-brand-blue transition-colors">
                                                        {featuredVideo.title}
                                                    </h4>
                                                    <p className="text-xs text-neutral-300 leading-relaxed">
                                                        {featuredVideo.caption}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })()}
                            </div>
                        </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Lightbox Modal del Proyecto */}
            <AnimatePresence>
                {selectedItem && activeGallery && (() => {
                    const selectedYoutubeId =
                        selectedItem.type === "video"
                            ? extractYouTubeId(selectedItem.src)
                            : null;
                    const isSelectedVertical =
                        selectedItem.type === "video" &&
                        selectedItem.orientation !== "horizontal";

                    return (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setActiveGallery(null)}
                            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
                        >
                            <motion.div
                                initial={{ scale: 0.96, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.96, opacity: 0 }}
                                onClick={(e) => e.stopPropagation()}
                                className={cn(
                                    "relative w-full rounded-2xl overflow-hidden bg-surface-sunken border border-white/15 shadow-2xl max-h-[92vh] flex flex-col",
                                    isSelectedVertical ? "max-w-[420px]" : "max-w-5xl"
                                )}
                            >
                                <button
                                    type="button"
                                    aria-label="Cerrar visor"
                                    onClick={() => setActiveGallery(null)}
                                    className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-brand-blue text-white flex items-center justify-center border border-white/15 transition-colors cursor-pointer"
                                >
                                    <X className="w-5 h-5" />
                                </button>

                                <div
                                    className={cn(
                                        "relative w-full bg-black overflow-hidden",
                                        isSelectedVertical
                                            ? "aspect-[9/16] max-h-[68vh] mx-auto"
                                            : "aspect-video"
                                    )}
                                >
                                    {selectedItem.type === "photo" ? (
                                        <Image
                                            src={selectedItem.src}
                                            alt={selectedItem.title}
                                            fill
                                            sizes="100vw"
                                            className="object-contain"
                                        />
                                    ) : selectedItem.isVideoSlot || !selectedYoutubeId ? (
                                        <div className="relative w-full h-full flex flex-col items-center justify-center text-center p-6">
                                            {selectedItem.poster && (
                                                <Image
                                                    src={selectedItem.poster}
                                                    alt={selectedItem.title}
                                                    fill
                                                    sizes="100vw"
                                                    className="object-cover opacity-35"
                                                />
                                            )}
                                            <div className="relative z-10 max-w-sm space-y-3 bg-black/80 border border-white/15 rounded-2xl p-5 backdrop-blur-md">
                                                <Film className="w-9 h-9 text-brand-blue mx-auto" />
                                                <h4 className="text-base font-bold text-white">
                                                    Contenedor listo para YouTube
                                                </h4>
                                                <p className="text-xs text-neutral-300 leading-relaxed">
                                                    Pegá el link de YouTube Shorts o YouTube en{" "}
                                                    <code className="px-1.5 py-0.5 rounded bg-white/10 text-white">
                                                        src
                                                    </code>{" "}
                                                    y quitá{" "}
                                                    <code className="px-1.5 py-0.5 rounded bg-white/10">
                                                        isVideoSlot
                                                    </code>{" "}
                                                    en{" "}
                                                    <code className="px-1.5 py-0.5 rounded bg-white/10">
                                                        src/lib/media-showcase.ts
                                                    </code>
                                                    .
                                                </p>
                                            </div>
                                        </div>
                                    ) : (
                                        <iframe
                                            src={`https://www.youtube-nocookie.com/embed/${selectedYoutubeId}?rel=0&autoplay=1&playsinline=1`}
                                            title={selectedItem.title}
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                            allowFullScreen
                                            className="w-full h-full border-0"
                                        />
                                    )}
                                </div>

                                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                                    <div className="space-y-1">
                                        <span className="text-[11px] font-bold uppercase tracking-widest text-brand-blue">
                                            {selectedItem.category}
                                            {selectedItem.location
                                                ? ` · ${selectedItem.location}`
                                                : ""}
                                        </span>
                                        <h3 className="text-lg sm:text-xl font-display font-bold text-white">
                                            {selectedItem.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-neutral-300">
                                            {selectedItem.caption}
                                        </p>
                                    </div>

                                    {activeGallery.items.length > 1 && (
                                        <div className="flex items-center gap-2 shrink-0">
                                            <button
                                                type="button"
                                                aria-label="Anterior"
                                                onClick={handlePrev}
                                                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white flex items-center justify-center transition-colors cursor-pointer"
                                            >
                                                <ChevronLeft className="w-5 h-5" />
                                            </button>
                                            <button
                                                type="button"
                                                aria-label="Siguiente"
                                                onClick={handleNext}
                                                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white flex items-center justify-center transition-colors cursor-pointer"
                                            >
                                                <ChevronRight className="w-5 h-5" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        </motion.div>
                    );
                })()}
            </AnimatePresence>
        </section>
    );
}
