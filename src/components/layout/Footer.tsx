import Image from "next/image";
import Link from "next/link";

const FOOTER_LINKS = [
    { label: "Inicio", href: "/" },
    { label: "Así Trabajamos", href: "/asi-trabajamos" },
    { label: "Formatos", href: "/formatos" },
    { label: "Nuestro Equipo", href: "/nuestro-equipo" },
    { label: "Nuestra Red", href: "/#portfolio" },
    { label: "Ofrece tu espacio", href: "/#ofrece" },
    { label: "Mapa de Cobertura", href: "/#mapa" },
    { label: "Contacto", href: "/#contacto" },
];

export function Footer() {
    return (
        <footer className="bg-surface-sunken border-t border-white/10 pt-20 pb-10 overflow-hidden">
            <div className="container px-6 md:px-12 xl:px-24 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
                    
                    {/* Branding */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="relative w-36 h-12 md:w-44 md:h-14">
                                <Image 
                                    src="/logo.jpeg" 
                                    alt="Zona Urbana" 
                                    fill 
                                    className="object-contain object-left" 
                                />
                            </div>
                            <div className="h-8 w-[1px] bg-white/20" />
                            <div className="relative w-8 h-10 shrink-0">
                                <Image 
                                    src="/aca-te-ven-bien-white.svg" 
                                    alt="Acá te ven bien" 
                                    fill 
                                    className="object-contain" 
                                />
                            </div>
                        </div>
                        <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
                            Expertos en comunicación visual y publicidad exterior. Transformamos marcas en hitos urbanos.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-6">
                        <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white/40">Secciones</h4>
                        <ul className="space-y-3.5">
                            {FOOTER_LINKS.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-neutral-400 hover:text-brand-blue transition-colors inline-flex items-center gap-1.5"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white/40">Ubicación</h4>
                        <div className="space-y-4">
                            <div>
                                <p className="text-[10px] text-neutral-500 uppercase font-black mb-1">Dirección</p>
                                <a 
                                    href="https://maps.google.com/?q=Trieste+110,+Union+Ferroviaria,+Buenos+Aires"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/location block"
                                >
                                    <p className="text-sm text-neutral-300 group-hover/location:text-brand-blue transition-colors font-medium">
                                        Trieste 110, Ezeiza
                                    </p>
                                    <p className="text-[10px] text-brand-blue/80 group-hover/location:text-brand-blue font-bold uppercase tracking-widest mt-1 transition-colors">
                                        Cómo llegar →
                                    </p>
                                </a>
                            </div>
                            <div className="pt-2">
                                <Link
                                    href="/#contacto"
                                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-neutral-300 hover:text-brand-blue transition-colors"
                                >
                                    <span>Ir al formulario de contacto →</span>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Social Media */}
                    <div className="space-y-6">
                        <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white/40">Redes Sociales</h4>
                        <div className="flex items-center gap-4">
                            <SocialLink href="https://www.instagram.com/zonaurbana.producciones" icon="instagram" label="Instagram de Zona Urbana" />
                            <SocialLink href="https://www.tiktok.com/@zona.urbana676?_r=1&_t=ZS-96KIvI6wPL6" icon="tiktok" label="TikTok de Zona Urbana" />
                        </div>
                        <div className="pt-4 p-4 rounded-xl bg-white/[0.02] border border-white/10">
                            <p className="text-[10px] text-brand-blue font-black uppercase tracking-widest mb-1 italic">Seguinos</p>
                            <p className="text-neutral-400 text-xs">Enterate de nuestras últimas instalaciones en tiempo real.</p>
                        </div>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[10px] uppercase font-bold tracking-widest text-neutral-500">
                        © {new Date().getFullYear()} ZONA URBANA PUBLICIDAD. TODOS LOS DERECHOS RESERVADOS.
                    </p>
                    <a
                        href="mailto:vaglimatias@gmail.com"
                        className="flex items-center gap-2 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500 group"
                    >
                        <span className="text-[9px] font-black uppercase tracking-tighter text-neutral-400 group-hover:text-brand-blue transition-colors">Full Stack Developer</span>
                        <span className="text-[10px] font-black text-white tracking-widest group-hover:text-brand-blue transition-colors">Matías Vagliviello</span>
                    </a>
                </div>
            </div>
        </footer>
    );
}

function SocialLink({ href, icon, label }: { href: string; icon: "instagram" | "tiktok" | "facebook"; label: string }) {
    const icons = {
        instagram: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
        ),
        tiktok: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
            </svg>
        ),
        facebook: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
            </svg>
        )
    };

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-neutral-400 hover:-translate-y-1 hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-[transform,background-color,color,border-color] duration-300"
        >
            {icons[icon]}
        </a>
    );
}
