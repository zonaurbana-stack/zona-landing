"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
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
    type MediaShowcaseItem,
} from "@/lib/media-showcase";
import { cn } from "@/lib/utils";

type FilterValue = "all" | "photo" | "video";

interface MediaGalleryProps {
    items: MediaShowcaseItem[];
    eyebrow?: string;
    heading: string;
    description: string;
    /** Si es true, los videos de YouTube se reproducen automáticamente en la tarjeta */
    autoplayVideos?: boolean;
}

export function MediaGallery({
    items,
    eyebrow = "Galería Multimedia",
    heading,
    description,
    autoplayVideos = false,
}: MediaGalleryProps) {
    const [filter, setFilter] = useState<FilterValue>("all");
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const [failedVideos, setFailedVideos] = useState<Record<string, boolean>>({});

    const counts = useMemo(() => {
        const photos = items.filter((item) => item.type === "photo").length;
        const videos = items.filter((item) => item.type === "video").length;
        return { all: items.length, photo: photos, video: videos };
    }, [items]);

    const filteredItems = useMemo(() => {
        if (filter === "all") return items;
        return items.filter((item) => item.type === filter);
    }, [items, filter]);

    const selectedItem =
        selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

    const handleNext = useCallback(() => {
        if (selectedIndex === null || filteredItems.length === 0) return;
        setSelectedIndex((selectedIndex + 1) % filteredItems.length);
    }, [selectedIndex, filteredItems.length]);

    const handlePrev = useCallback(() => {
        if (selectedIndex === null || filteredItems.length === 0) return;
        setSelectedIndex(
            (selectedIndex - 1 + filteredItems.length) % filteredItems.length
        );
    }, [selectedIndex, filteredItems.length]);

    useEffect(() => {
        if (selectedIndex === null) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setSelectedIndex(null);
            if (event.key === "ArrowRight") handleNext();
            if (event.key === "ArrowLeft") handlePrev();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [selectedIndex, handleNext, handlePrev]);

    const markVideoFailed = (id: string) => {
        setFailedVideos((prev) => ({ ...prev, [id]: true }));
    };

    const filterTabs: { value: FilterValue; label: string; count: number }[] = [
        { value: "all", label: "Todos", count: counts.all },
        { value: "photo", label: "Fotos", count: counts.photo },
        { value: "video", label: "Videos", count: counts.video },
    ];

    return (
        <section className="py-12 md:py-16 relative">
            <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header + Filtros */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
                    <div className="max-w-2xl space-y-3">
                        <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-brand-blue">
                            <span className="w-6 h-px bg-brand-blue" />
                            {eyebrow}
                        </span>
                        <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white">
                            {heading}
                        </h2>
                        <p className="text-neutral-300 text-base md:text-lg leading-relaxed">
                            {description}
                        </p>
                    </div>

                    {counts.video > 0 && counts.photo > 0 && (
                        <div
                            role="tablist"
                            aria-label="Filtrar galería por tipo de archivo"
                            className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-surface-sunken border border-white/10 self-start lg:self-auto"
                        >
                        {filterTabs.map((tab) => {
                            const active = filter === tab.value;
                            return (
                                <button
                                    key={tab.value}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => {
                                        setFilter(tab.value);
                                        setSelectedIndex(null);
                                    }}
                                    className={cn(
                                        "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                                        active
                                            ? "bg-brand-blue text-white shadow-lg shadow-brand-blue/25"
                                            : "text-neutral-400 hover:text-white hover:bg-white/5"
                                    )}
                                >
                                    {tab.value === "photo" && <Camera className="w-3.5 h-3.5" />}
                                    {tab.value === "video" && <Film className="w-3.5 h-3.5" />}
                                    <span>{tab.label}</span>
                                    <span
                                        className={cn(
                                            "px-1.5 py-0.5 rounded-md text-[10px] font-bold",
                                            active
                                                ? "bg-white/20 text-white"
                                                : "bg-white/5 text-neutral-400"
                                        )}
                                    >
                                        {tab.count}
                                    </span>
                                </button>
                            );
                        })}
                        </div>
                    )}
                </div>

                {/* Grid Multimedia */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                    {filteredItems.map((item, idx) => {
                        const youtubeId =
                            item.type === "video" ? extractYouTubeId(item.src) : null;
                        const isVerticalVideo =
                            item.type === "video" && item.orientation !== "horizontal";
                        const showVideoPlaceholder =
                            item.type === "video" &&
                            (item.isVideoSlot || (!youtubeId && failedVideos[item.id]));
                        const videoPreviewSrc =
                            item.poster ??
                            (youtubeId
                                ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`
                                : undefined);

                        return (
                            <motion.article
                                key={item.id}
                                layout
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                                className={cn(
                                    "group rounded-2xl overflow-hidden border border-white/10 bg-surface-raised/90 hover:border-brand-blue/40 transition-all duration-300 flex flex-col shadow-xl w-full h-full",
                                    isVerticalVideo && "max-w-[300px] mx-auto"
                                )}
                            >
                                {/* Media Container */}
                                <div
                                    onClick={() => setSelectedIndex(idx)}
                                    className={cn(
                                        "relative w-full overflow-hidden bg-surface-sunken cursor-pointer",
                                        item.type === "photo"
                                            ? "aspect-[4/3]"
                                            : isVerticalVideo
                                              ? "aspect-[9/16]"
                                              : "aspect-video"
                                    )}
                                >
                                    {item.type === "photo" ? (
                                        <Image
                                            src={item.src}
                                            alt={item.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : youtubeId && !item.isVideoSlot && autoplayVideos ? (
                                        <iframe
                                            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&playsinline=1&controls=1&rel=0&modestbranding=1`}
                                            title={item.title}
                                            loading="lazy"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                            allowFullScreen
                                            className="w-full h-full border-0"
                                        />
                                    ) : youtubeId && !item.isVideoSlot ? (
                                        <>
                                            {videoPreviewSrc && (
                                                <Image
                                                    src={videoPreviewSrc}
                                                    alt={item.title}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                    className="object-cover brightness-85 transition-transform duration-500 group-hover:scale-105"
                                                />
                                            )}
                                            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-black/25">
                                                <div className="w-14 h-14 rounded-full bg-brand-blue/95 text-white flex items-center justify-center shadow-lg shadow-brand-blue/40 group-hover:scale-110 transition-transform">
                                                    <Play className="w-6 h-6 ml-0.5 fill-current" />
                                                </div>
                                                {isVerticalVideo && (
                                                    <span className="mt-3 px-2.5 py-0.5 rounded-full bg-black/75 border border-white/15 text-[10px] font-bold uppercase tracking-wider text-neutral-200">
                                                        Reel / Short 9:16
                                                    </span>
                                                )}
                                            </div>
                                        </>
                                    ) : showVideoPlaceholder ? (
                                        <>
                                            {videoPreviewSrc && (
                                                <Image
                                                    src={videoPreviewSrc}
                                                    alt={item.title}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                    className="object-cover brightness-75 transition-transform duration-500 group-hover:scale-105"
                                                />
                                            )}
                                            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-black/30">
                                                <div className="w-14 h-14 rounded-full bg-brand-blue/90 text-white flex items-center justify-center shadow-lg shadow-brand-blue/40 group-hover:scale-110 transition-transform">
                                                    <Play className="w-6 h-6 ml-0.5 fill-current" />
                                                </div>
                                                <span className="mt-3 px-2.5 py-1 rounded-full bg-black/75 border border-white/15 text-[10px] font-bold uppercase tracking-wider text-neutral-200">
                                                    {isVerticalVideo
                                                        ? "Listo para YouTube Shorts (9:16)"
                                                        : "Listo para YouTube (16:9)"}
                                                </span>
                                            </div>
                                        </>
                                    ) : (
                                        <video
                                            src={item.src}
                                            poster={item.poster}
                                            controls
                                            autoPlay
                                            muted
                                            loop
                                            playsInline
                                            preload="metadata"
                                            onError={() => markVideoFailed(item.id)}
                                            onClick={(e) => e.stopPropagation()}
                                            className="w-full h-full object-cover"
                                        />
                                    )}

                                    {/* Overlay Badges */}
                                    <div className="pointer-events-none absolute inset-x-0 top-0 p-3 flex items-center justify-between gap-2 bg-gradient-to-b from-black/70 via-black/25 to-transparent">
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-wider text-white">
                                            {item.type === "video" ? (
                                                <Film className="w-3 h-3 text-brand-blue" />
                                            ) : (
                                                <Camera className="w-3 h-3 text-brand-blue" />
                                            )}
                                            {item.category}
                                        </span>

                                        <button
                                            type="button"
                                            aria-label={`Ampliar ${item.title}`}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedIndex(idx);
                                            }}
                                            className="pointer-events-auto w-8 h-8 rounded-full bg-black/70 hover:bg-brand-blue backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                                        >
                                            <Maximize2 className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>

                                {/* Card Body */}
                                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                                    <div className="space-y-1.5">
                                        <h3 className="text-lg font-display font-bold text-white group-hover:text-brand-blue transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-neutral-300 leading-relaxed">
                                            {item.caption}
                                        </p>
                                    </div>

                                    {item.location && (
                                        <div className="pt-2 border-t border-white/5 flex items-center gap-1.5 text-xs text-neutral-400">
                                            <MapPin className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                                            <span>{item.location}</span>
                                        </div>
                                    )}
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedItem && (() => {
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
                            onClick={() => setSelectedIndex(null)}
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
                                    onClick={() => setSelectedIndex(null)}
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
                                ) : selectedItem.isVideoSlot ||
                                  (!selectedYoutubeId &&
                                      failedVideos[selectedItem.id]) ? (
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
                                        <div className="relative z-10 max-w-md space-y-3 bg-black/75 border border-white/15 rounded-2xl p-6 backdrop-blur-md">
                                            <Film className="w-10 h-10 text-brand-blue mx-auto" />
                                            <h4 className="text-lg font-bold text-white">
                                                Contenedor listo para YouTube
                                            </h4>
                                            <p className="text-xs text-neutral-300 leading-relaxed">
                                                Guardá el link de YouTube Shorts o YouTube en{" "}
                                                <code className="px-1.5 py-0.5 rounded bg-white/10 text-white">
                                                    src
                                                </code>{" "}
                                                y quitá <code className="px-1 py-0.5 rounded bg-white/10">isVideoSlot</code> en{" "}
                                                <code className="px-1 py-0.5 rounded bg-white/10">src/lib/media-showcase.ts</code>{" "}
                                                para cargarlo aquí.
                                            </p>
                                        </div>
                                    </div>
                                ) : selectedYoutubeId ? (
                                    <iframe
                                        src={`https://www.youtube-nocookie.com/embed/${selectedYoutubeId}?rel=0&autoplay=1&playsinline=1`}
                                        title={selectedItem.title}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        allowFullScreen
                                        className="w-full h-full border-0"
                                    />
                                ) : (
                                    <video
                                        src={selectedItem.src}
                                        poster={selectedItem.poster}
                                        controls
                                        autoPlay
                                        playsInline
                                        onError={() => markVideoFailed(selectedItem.id)}
                                        className="w-full h-full object-contain"
                                    />
                                )}
                            </div>

                            <div className="p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                                <div className="space-y-1">
                                    <span className="text-[11px] font-bold uppercase tracking-widest text-brand-blue">
                                        {selectedItem.category}
                                        {selectedItem.location ? ` · ${selectedItem.location}` : ""}
                                    </span>
                                    <h3 className="text-xl font-display font-bold text-white">
                                        {selectedItem.title}
                                    </h3>
                                    <p className="text-sm text-neutral-300">
                                        {selectedItem.caption}
                                    </p>
                                </div>

                                {filteredItems.length > 1 && (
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
