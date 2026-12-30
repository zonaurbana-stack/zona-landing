import localFont from "next/font/local";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { getBillboardFormats } from "@/lib/formats";
import { FormatsShowcase, type FormatShowcaseItem } from "./FormatsShowcase";
import styles from "./formatos.module.css";

const signageDisplay = localFont({
    src: [
        { path: "../fonts/barlow-condensed-600.woff2", weight: "600" },
        { path: "../fonts/barlow-condensed-700.woff2", weight: "700" },
        { path: "../fonts/barlow-condensed-800.woff2", weight: "800" },
        { path: "../fonts/barlow-condensed-900.woff2", weight: "900" },
    ],
    variable: "--font-signage",
});

const signageMono = localFont({
    src: "../fonts/jetbrains-mono.woff2",
    weight: "500 700",
    adjustFontFallback: false,
    variable: "--font-signage-mono",
});

export const metadata = {
    title: "Formatos de publicidad en vía pública | Zona Urbana",
    description:
        "Descubrí todos los formatos de cartelería exterior de Zona Urbana: refugios, cartelería vial, pantallas transluminadas, columnas, terrazas, medianeras y pantalla LED.",
};

interface FormatVisualConfig {
    photo: string;
    alt: string;
    tag: string;
    description: string;
    specs: string[];
    placement: string;
    isLed?: boolean;
}

const FORMAT_VISUALS: Record<string, FormatVisualConfig> = {
    refugio: {
        photo: "/via-publica/refuj2.webp",
        alt: "Refugio publicitario iluminado en Canning",
        tag: "MOBILIARIO URBANO",
        description:
            "Presencia constante a la altura de la vista en paradas y corredores comerciales, con excelente tiempo de lectura.",
        specs: ["Iluminación nocturna", "Impacto peatonal y vehicular"],
        placement: "Avenidas, paradas y centros comerciales",
    },
    cartelera_simple: {
        photo: "/via-publica/carteleria-mostaza.webp",
        alt: "Cartel de Auto Mostaza con iluminación frontal",
        tag: "FRONTLIGHT VIAL",
        description:
            "Clásico soporte de alto rendimiento en avenidas de flujo intenso, ideal para campañas de frecuencia y recordación.",
        specs: ["Iluminación frontal", "Alto tránsito diario"],
        placement: "Accesos, avenidas y esquinas clave",
    },
    pantalla_trasnluminada: {
        photo: "/via-publica/pantalla-transluminada-v2.webp",
        alt: "Pantalla transluminada con publicidad de McDonald’s junto a la ruta provincial 58",
        tag: "BACKLIGHT 24H",
        description:
            "Caja retroiluminada de gran nitidez que resalta los colores de tu marca tanto a plena luz del día como de noche.",
        specs: ["Retroiluminación pareja", "Máxima legibilidad nocturna"],
        placement: "Rutas provinciales y corredores rápidos",
    },
    pantalla_transluminada: {
        photo: "/via-publica/pantalla-transluminada-v2.webp",
        alt: "Pantalla transluminada con publicidad de McDonald’s junto a la ruta provincial 58",
        tag: "BACKLIGHT 24H",
        description:
            "Caja retroiluminada de gran nitidez que resalta los colores de tu marca tanto a plena luz del día como de noche.",
        specs: ["Retroiluminación pareja", "Máxima legibilidad nocturna"],
        placement: "Rutas provinciales y corredores rápidos",
    },
    columna: {
        photo: "/via-publica/columna.webp",
        alt: "Columna publicitaria de McDonald’s en el cantero central frente a Coto",
        tag: "GRAN VISIBILIDAD",
        description:
            "Estructura elevada sobre canteros y accesos estratégicos para captar la atención vehicular desde larga distancia.",
        specs: ["Lectura a larga distancia", "Doble frente estratégico"],
        placement: "Canteros centrales y accesos principales",
    },
    terraza: {
        photo: "/via-publica/terraza-amar-azul.webp",
        alt: "Cartel de Amar Azul y Damas Gratis en la terraza de un supermercado",
        tag: "GRAN FORMATO",
        description:
            "Dominio visual desde las alturas sobre esquinas y puntos neurálgicos donde el tránsito converge.",
        specs: ["Escala monumental", "Referencia urbana"],
        placement: "Terrazas en cruces y arterias comerciales",
    },
    medianera: {
        photo: "/via-publica/medianera.webp",
        alt: "Publicidad en la medianera de un edificio sobre una avenida comercial",
        tag: "IMPACTO ARQUITECTÓNICO",
        description:
            "Gran paño vertical integrado al paisaje urbano que convierte tu campaña en un hito imposible de ignorar.",
        specs: ["Presencia dominante", "Ideal branding masivo"],
        placement: "Edificios sobre avenidas comerciales",
    },
    pantalla_led: {
        photo: "/via-publica/pantalla-led-ypf-v2.webp",
        alt: "Pantalla LED sobre un local con una campaña de YPF y la selección argentina",
        tag: "DIGITAL LED FULL HD",
        description:
            "Contenido dinámico en movimiento, brillo de alta intensidad y actualización ágil para campañas de alto impacto.",
        specs: ["Video y movimiento", "Brillo extremo día/noche"],
        placement: "Puntos de máxima concentración comercial",
        isLed: true,
    },
};

const FALLBACK_VISUAL: FormatVisualConfig = {
    photo: "/via-publica/cartepubli.jpeg",
    alt: "Soporte publicitario en vía pública de Zona Urbana",
    tag: "VÍA PÚBLICA",
    description:
        "Soporte exterior diseñado para potenciar la visibilidad de tu marca en puntos de alto tránsito.",
    specs: ["Alto impacto", "Ubicación estratégica"],
    placement: "Principales corredores urbanos",
};

export default async function FormatsPage() {
    const formats = await getBillboardFormats();

    const items: FormatShowcaseItem[] = formats.map(({ type, label, count }, index) => {
        const visual = FORMAT_VISUALS[type.toLowerCase()] ?? FALLBACK_VISUAL;
        return {
            type,
            code: `ZU-${String(index + 1).padStart(2, "0")}`,
            label,
            count,
            ...visual,
        };
    });

    return (
        <div className={`${signageDisplay.variable} ${signageMono.variable}`}>
            <Navbar />
            <main className={styles.page}>
                <FormatsShowcase items={items} />
            </main>
            <WhatsAppButton />
            <Footer />
        </div>
    );
}
