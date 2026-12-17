"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SellSpaceModal } from "@/components/ui/SellSpaceModal";
import { SellSpaceInfoModal } from "@/components/ui/SellSpaceInfoModal";

export const SellYourSpace = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);

    return (
        <section className="relative py-24 overflow-hidden border-t border-white/5" id="ofrece">
            {/* Background with gradient darker than main bg to separate sections */}
            <div className="absolute inset-0 bg-brand-dark/50" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)] pointer-events-none" />

            {/* Decorative gradient orb */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-brand-blue/15 rounded-full blur-[110px] opacity-30 pointer-events-none transform-gpu" />

            <div className="container relative z-10 mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-brand-blue text-[11px] font-bold uppercase tracking-[0.25em] mb-6">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                            Propietarios &amp; Inmuebles
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/75">
                            ¿Tenés un espacio para vender?
                        </h2>
                        <p className="text-xl text-neutral-300/80 mb-10 max-w-2xl mx-auto leading-relaxed">
                            En Zona Urbana nos encargamos de todo el proceso. Desde la tasación hasta la firma, garantizamos una experiencia premium y sin complicaciones.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(true)}
                                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-brand-blue text-white rounded-full font-semibold transition-all duration-300 hover:bg-brand-blue/90 hover:scale-[1.03] active:scale-[0.98] shadow-[0_0_24px_-4px_rgba(var(--brand-blue-rgb),0.55)] hover:shadow-[0_0_32px_-2px_rgba(var(--brand-blue-rgb),0.75)] cursor-pointer"
                            >
                                <span>Vender mi espacio</span>
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </button>

                            <button
                                type="button"
                                onClick={() => setIsInfoModalOpen(true)}
                                className="px-8 py-4 text-white/80 hover:text-white transition-colors font-medium border border-white/15 rounded-full hover:bg-white/5 hover:border-white/25 cursor-pointer"
                            >
                                Más información
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>

            <SellSpaceModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />

            <SellSpaceInfoModal
                isOpen={isInfoModalOpen}
                onClose={() => setIsInfoModalOpen(false)}
                onOpenForm={() => {
                    setIsInfoModalOpen(false);
                    setIsModalOpen(true);
                }}
            />
        </section>
    );
};

