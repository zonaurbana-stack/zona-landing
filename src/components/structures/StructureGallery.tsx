"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import type { StructureImage } from "@/lib/structures/schemas";

interface StructureGalleryProps {
    images: StructureImage[];
    structureName: string;
}

export function StructureGallery({
    images,
    structureName,
}: StructureGalleryProps) {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    useEffect(() => {
        if (activeIndex === null) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setActiveIndex(null);
            if (e.key === "ArrowRight") {
                setActiveIndex((prev) =>
                    prev === null ? null : (prev + 1) % images.length
                );
            }
            if (e.key === "ArrowLeft") {
                setActiveIndex((prev) =>
                    prev === null ? null : (prev - 1 + images.length) % images.length
                );
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [activeIndex, images.length]);

    if (images.length <= 1) return null;

    return (
        <section className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                    Galería fotográfica
                </h2>
                <span className="text-xs text-neutral-400">
                    {images.length} imágenes
                </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {images.map((img, idx) => (
                    <button
                        key={`${img.url}-${idx}`}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-surface-sunken border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                    >
                        <Image
                            src={img.url}
                            alt={img.alt || `${structureName} — foto ${idx + 1}`}
                            fill
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                            <Expand className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        {img.is_illustrative && (
                            <span className="absolute bottom-2 left-2 rounded bg-black/75 border border-white/15 px-1.5 py-0.5 text-[10px] font-medium text-neutral-200 backdrop-blur-sm">
                                Ilustrativa
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {activeIndex !== null && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Visor de imágenes"
                    className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
                >
                    <button
                        type="button"
                        aria-label="Cerrar galería"
                        onClick={() => setActiveIndex(null)}
                        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    {images.length > 1 && (
                        <>
                            <button
                                type="button"
                                aria-label="Imagen anterior"
                                onClick={() =>
                                    setActiveIndex(
                                        (activeIndex - 1 + images.length) % images.length
                                    )
                                }
                                className="absolute left-3 md:left-6 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                                type="button"
                                aria-label="Imagen siguiente"
                                onClick={() =>
                                    setActiveIndex((activeIndex + 1) % images.length)
                                }
                                className="absolute right-3 md:right-6 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </>
                    )}

                    <div className="relative w-full max-w-4xl aspect-[16/10]">
                        <Image
                            src={images[activeIndex].url}
                            alt={
                                images[activeIndex].alt ||
                                `${structureName} — foto ${activeIndex + 1}`
                            }
                            fill
                            sizes="100vw"
                            className="object-contain"
                        />
                    </div>

                    {(images[activeIndex].caption || images[activeIndex].is_illustrative) && (
                        <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-neutral-200 bg-black/75 px-4 py-1.5 rounded-full border border-white/10 max-w-[90vw] text-center">
                            {images[activeIndex].is_illustrative && (
                                <span className="font-semibold text-white">
                                    Imagen ilustrativa
                                    {images[activeIndex].caption ? " · " : ""}
                                </span>
                            )}
                            {images[activeIndex].caption}
                        </p>
                    )}
                </div>
            )}
        </section>
    );
}
