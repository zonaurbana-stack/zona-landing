"use client";

import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

const NAV_LINKS = [
    { href: "/", label: "Inicio", exact: true },
    { href: "/asi-trabajamos", label: "Así Trabajamos", prefix: "/asi-trabajamos" },
    { href: "/formatos", label: "Formatos", prefix: "/formatos" },
    { href: "/nuestro-equipo", label: "Nuestro Equipo", prefix: "/nuestro-equipo" },
    { href: "/#portfolio", label: "Nuestra Red" },
    { href: "/#ofrece", label: "Ofrece tu espacio" },
    { href: "/#mapa", label: "Mapa de Cobertura" },
    { href: "/#contacto", label: "Contacto" },
];

export function Navbar() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const isSubpageRoute =
        pathname.startsWith("/estructuras") ||
        pathname.startsWith("/formatos") ||
        pathname.startsWith("/asi-trabajamos") ||
        pathname.startsWith("/nuestro-equipo");

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 30,
        restDelta: 0.001,
    });

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Bloqueo de scroll y cierre con Escape en el menú móvil
    useEffect(() => {
        if (!isMenuOpen) return;
        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsMenuOpen(false);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = originalOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isMenuOpen]);

    return (
        <>
            <nav
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-[background-color,padding,border-color] duration-300 border-b border-transparent",
                    scrolled || isSubpageRoute
                        ? "bg-surface/85 backdrop-blur-md border-white/10 py-3.5"
                        : "bg-transparent py-6"
                )}
            >
                <div className="w-full px-4 md:px-8 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5 group">
                        <div className="relative w-36 h-12 sm:w-44 sm:h-14 md:w-56 md:h-16 group-hover:scale-105 transition-transform duration-300">
                            <Image
                                src="/logo.jpeg"
                                alt="Zona Urbana"
                                fill
                                className="object-contain object-left"
                                priority
                            />
                        </div>
                        <div className="h-7 sm:h-8 md:h-10 w-[1px] bg-white/20" />
                        <div className="relative w-7 h-9 sm:w-8 sm:h-11 md:w-10 md:h-13 shrink-0 group-hover:scale-105 transition-transform duration-300">
                            <Image
                                src="/aca-te-ven-bien-white.svg"
                                alt="Acá te ven bien"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </Link>

                    <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-neutral-300">
                        {NAV_LINKS.map((item) => {
                            const isActive =
                                (item.exact && pathname === "/") ||
                                (item.prefix ? pathname.startsWith(item.prefix) : false);
                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className={cn(
                                        "relative py-1 transition-colors hover:text-white after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-brand-blue after:origin-left after:transition-transform after:duration-300",
                                        isActive
                                            ? "text-white font-semibold after:scale-x-100"
                                            : "after:scale-x-0 hover:after:scale-x-100"
                                    )}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Mobile Menu Toggle */}
                        <button
                            type="button"
                            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                            aria-expanded={isMenuOpen}
                            className="lg:hidden text-neutral-300 hover:text-white transition-colors z-50 relative cursor-pointer"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Barra de progreso de lectura (GPU scaleX) */}
                <motion.div
                    aria-hidden="true"
                    style={{ scaleX }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-blue/60 via-brand-blue to-brand-blue origin-left pointer-events-none"
                />
            </nav>

            {/* Mobile Menu Overlay fuera del <nav> para no quedar atrapado por backdrop-blur */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl lg:hidden pt-28 px-6 flex flex-col"
                    >
                        <div className="flex flex-col gap-6 text-2xl font-medium text-white/80">
                            {NAV_LINKS.map((item) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="border-b border-white/10 pb-4 hover:text-white hover:border-brand-blue/50 transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>

                        <div className="mt-auto mb-12 space-y-3">
                            <p className="text-neutral-500 text-sm uppercase tracking-widest">Contacto</p>
                            <a href="https://wa.me/5491163828772" target="_blank" rel="noopener noreferrer" className="block text-xl text-white hover:text-brand-blue transition-colors">
                                +54 9 11 6382-8772
                            </a>
                            <p className="text-neutral-400 text-sm">Trieste 110, Ezeiza</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
