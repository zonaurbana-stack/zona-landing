import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Work } from "../sections/portfolioWorks";

interface WorksModalProps {
    title: string;
    works: Work[];
    initialIndex: number;
    onClose: () => void;
}

const control = "grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 hover:bg-white/25";

export function WorksModal({ title, works, initialIndex, onClose }: WorksModalProps) {
    const dialog = useRef<HTMLDialogElement>(null);
    const touch = useRef<number | null>(null);
    const [index, setIndex] = useState(initialIndex);
    const work = works[index];
    const move = (step: number) => setIndex(i => (i + step + works.length) % works.length);

    useEffect(() => {
        const element = dialog.current!;
        const overflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        element.showModal();
        return () => {
            element.close();
            document.body.style.overflow = overflow;
        };
    }, []);

    return (
        <dialog ref={dialog} aria-label={title} onCancel={onClose}
            onKeyDown={event => {
                if (event.target instanceof HTMLVideoElement) return;
                if (event.key === "ArrowRight") move(1);
                if (event.key === "ArrowLeft") move(-1);
            }}
            className="fixed inset-0 m-auto h-dvh max-h-none w-full max-w-none bg-black/95 text-white backdrop:bg-black/80">
            <div className="mx-auto flex h-full max-w-screen-2xl flex-col gap-3 p-4">
                <div className="flex items-center justify-between">
                    <span className="font-bold">{title}</span>
                    <span className="tabular-nums">{index + 1} / {works.length}</span>
                    <button className={control} aria-label="Cerrar galería" onClick={onClose}><X /></button>
                </div>
                <div className="relative min-h-0 flex-1"
                    onTouchStart={event => {
                        touch.current = event.touches.length === 1 ? event.touches[0].clientX : null;
                    }}
                    onTouchEnd={event => {
                        if (touch.current === null || work.video) return;
                        const delta = event.changedTouches[0].clientX - touch.current;
                        if (Math.abs(delta) > 50) move(delta < 0 ? 1 : -1);
                        touch.current = null;
                    }}>
                    {work.video ? (
                        <video key={work.video} src={work.video} poster={work.src} aria-label={work.caption}
                            controls playsInline autoPlay muted className="h-full w-full object-contain" />
                    ) : (
                        <Image key={work.src} fill unoptimized loading="eager" src={work.src}
                            alt={work.caption} className="object-contain" />
                    )}
                </div>
                <div className="flex items-center justify-between gap-3">
                    <button className={control} aria-label="Trabajo anterior" onClick={() => move(-1)}><ChevronLeft /></button>
                    <p aria-live="polite" className="text-center text-sm sm:text-base">{work.caption}</p>
                    <button className={control} aria-label="Trabajo siguiente" onClick={() => move(1)}><ChevronRight /></button>
                </div>
            </div>
        </dialog>
    );
}
