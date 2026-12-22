export type MediaType = "photo" | "video";
export type MediaOrientation = "vertical" | "horizontal";

export interface MediaShowcaseItem {
    id: string;
    type: MediaType;
    /**
     * Para fotos: ruta en /public (ej: /via-publica/mono1.jpeg).
     * Para videos: URL de YouTube (Shorts, watch?v= o youtu.be) o ruta local .mp4.
     */
    src: string;
    /** Imagen de portada para videos (opcional pero recomendada) */
    poster?: string;
    /** Orientación del video: "vertical" para formato IG/Shorts (9:16) o "horizontal" (16:9) */
    orientation?: MediaOrientation;
    title: string;
    category: string;
    caption: string;
    location?: string;
    /** Marca como espacio preparado para cargar el link definitivo de YouTube */
    isVideoSlot?: boolean;
}

/**
 * Extrae el ID de un video de YouTube desde URLs estándar, Shorts, youtu.be o embed.
 */
export function extractYouTubeId(url: string): string | null {
    const trimmed = url.trim();
    if (!trimmed) return null;

    const patterns = [
        /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
        /(?:youtube\.com\/watch\?.*v=)([a-zA-Z0-9_-]{11})/,
        /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
        /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    ];

    for (const pattern of patterns) {
        const match = trimmed.match(pattern);
        if (match?.[1]) return match[1];
    }

    return null;
}

export interface FeaturedProject {
    id: string;
    title: string;
    location: string;
    tag: string;
    description: string;
    media: MediaShowcaseItem[];
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
    {
        id: "duty-posadas",
        title: "Duty Posadas",
        location: "Posadas, Misiones",
        tag: "Proyecto Destacado",
        description:
            "Desarrollo integral de cartelería comercial, corpóreos iluminados y gráfica de alto estándar para espacio Duty.",
        media: [
            {
                id: "duty-1",
                type: "photo",
                src: "/duty/duty-1.jpeg",
                title: "Duty Posadas — Descarga & Logística",
                category: "Duty Posadas",
                location: "Posadas, Misiones",
                caption: "Operativo de llegada y descarga de estructuras con camión grúa propio.",
            },
            {
                id: "duty-7",
                type: "photo",
                src: "/duty/duty-7.jpeg",
                title: "Duty Posadas — Cartel Iluminado de Noche",
                category: "Duty Posadas",
                location: "Posadas, Misiones",
                caption: "Vista nocturna del cartel corpóreo completo con iluminación LED.",
            },
            {
                id: "duty-3",
                type: "photo",
                src: "/duty/duty-3.jpeg",
                title: "Duty Posadas — Montaje en Altura",
                category: "Duty Posadas",
                location: "Posadas, Misiones",
                caption: "Izaje y fijación de módulos corpóreos con grúa y plataforma tijera.",
            },
            {
                id: "duty-4",
                type: "photo",
                src: "/duty/duty-4.jpeg",
                title: "Duty Posadas — Avance de Frente",
                category: "Duty Posadas",
                location: "Posadas, Misiones",
                caption: "Colocación estructural sobre la fachada principal del complejo.",
            },
            {
                id: "duty-5",
                type: "photo",
                src: "/duty/duty-5.jpeg",
                title: "Duty Posadas — Vista Amplia de Obra",
                category: "Duty Posadas",
                location: "Posadas, Misiones",
                caption: "Panorámica del frente durante el montaje de la marquesina principal.",
            },
            {
                id: "duty-6",
                type: "photo",
                src: "/duty/duty-6.jpeg",
                title: "Duty Posadas — Así Trabajamos",
                category: "Duty Posadas",
                location: "Posadas, Misiones",
                caption: "Equipo técnico trabajando en altura sobre plataforma elevadora.",
            },
            {
                id: "duty-8",
                type: "photo",
                src: "/duty/duty-8.jpeg",
                title: "Duty Posadas — Instalación del Isotipo",
                category: "Duty Posadas",
                location: "Posadas, Misiones",
                caption: "Colocación final del sol corpóreo iluminado en la fachada.",
            },
            {
                id: "duty-vid-1",
                type: "video",
                src: "https://youtube.com/shorts/wIwdczNGk0I?feature=share",
                poster: "/duty/duty-7.jpeg",
                orientation: "vertical",
                title: "Duty Posadas — Recorrido de Obra",
                category: "Video · Duty Posadas",
                location: "Posadas, Misiones",
                caption: "Video vertical del proyecto e instalación final en Duty Posadas.",
            },
        ],
    },
    {
        id: "aeropuerto",
        title: "Aeropuerto",
        location: "Aeropuerto Internacional",
        tag: "Proyecto Destacado",
        description:
            "Señalética integral, gráfica de gran formato e instalación en altura bajo estrictos protocolos operativos.",
        media: [
            {
                id: "aero-1",
                type: "photo",
                src: "/aeropuerto/aero-1.jpeg",
                title: "Aeropuerto — Vista Principal",
                category: "Aeropuerto",
                location: "Aeropuerto Internacional",
                caption: "Instalación integral y señalética ejecutada en terminal aeroportuaria.",
            },
            {
                id: "aero-2",
                type: "photo",
                src: "/aeropuerto/aero-2.jpeg",
                title: "Aeropuerto — Señalética & Gráfica",
                category: "Aeropuerto",
                location: "Aeropuerto Internacional",
                caption: "Piezas gráficas de alta definición y terminación arquitectónica.",
            },
            {
                id: "aero-3",
                type: "photo",
                src: "/aeropuerto/aero-3.jpeg",
                title: "Aeropuerto — Detalle de Montaje",
                category: "Aeropuerto",
                location: "Aeropuerto Internacional",
                caption: "Colocación de precisión cuidando cada encuentro y terminación.",
            },
            {
                id: "aero-4",
                type: "photo",
                src: "/aeropuerto/aero-4.jpeg",
                title: "Aeropuerto — Obra Terminada",
                category: "Aeropuerto",
                location: "Aeropuerto Internacional",
                caption: "Resultado final integrado al tránsito y estética del aeropuerto.",
            },
            {
                id: "aero-5",
                type: "photo",
                src: "/senaletica/aero.jpeg",
                title: "Aeropuerto — Equipo en Acción",
                category: "Aeropuerto",
                location: "Aeropuerto Ezeiza",
                caption: "Nuestro equipo técnico trabajando en la instalación en aeropuerto.",
            },
            {
                id: "aero-vid-1",
                type: "video",
                src: "https://youtube.com/shorts/DjOG8Cyfwcs?feature=share",
                poster: "/aeropuerto/aero-1.jpeg",
                orientation: "vertical",
                title: "Aeropuerto — Operativo de Montaje",
                category: "Video · Aeropuerto",
                location: "Aeropuerto Ezeiza",
                caption: "Registro vertical de la instalación y terminación en aeropuerto.",
            },
        ],
    },
];

export interface ProcessStep {
    number: string;
    title: string;
    subtitle: string;
    description: string;
    deliverable: string;
}

export interface HistoryMilestone {
    year: string;
    badge: string;
    title: string;
    description: string;
}

export interface TeamCapability {
    title: string;
    metric: string;
    description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
    {
        number: "01",
        title: "Diagnóstico & Ubicación",
        subtitle: "Estrategia en territorio",
        description:
            "Analizamos el flujo vehicular y peatonal, ángulos de lectura, iluminación nocturna y entorno comercial para elegir el soporte exacto donde tu marca rinde más.",
        deliverable: "Propuesta de puntos estratégicos",
    },
    {
        number: "02",
        title: "Ingeniería & Taller Propio",
        subtitle: "Producción sin intermediarios",
        description:
            "Fabricamos estructuras en nuestro taller de herrería de 200 m², fresamos con pantógrafo CNC e imprimimos en gran formato Roland para controlar cada milímetro de calidad.",
        deliverable: "Estructuras y gráficas certificadas",
    },
    {
        number: "03",
        title: "Montaje de Alta Complejidad",
        subtitle: "Flota y equipo especializado",
        description:
            "Instalamos en rutas, autopistas, terrazas, medianeras y aeropuertos con protocolos de seguridad en altura, cumplimiento de plazos y terminación impecable.",
        deliverable: "Instalación llave en mano",
    },
    {
        number: "04",
        title: "Seguimiento & Mantenimiento",
        subtitle: "Presencia impecable 24/7",
        description:
            "Verificamos iluminación frontlight, backlight y pantallas LED de forma continua para asegurar que tu campaña se vea siempre como el primer día.",
        deliverable: "Reporte fotográfico y soporte continuo",
    },
];

/**
 * Trabajos Premium para el template "Así Trabajamos".
 * Para agregar videos de YouTube (Shorts/Reels verticales o 16:9):
 * pegá la URL de YouTube en `src`, elegí `orientation: "vertical"` (formato IG)
 * o `"horizontal"`, y quitá `isVideoSlot: true`.
 */
export const PREMIUM_WORKS_MEDIA: MediaShowcaseItem[] = [
    {
        id: "prem-1",
        type: "photo",
        src: "/via-publica/pantalla-led-ypf-v2.jpeg",
        title: "Pantalla LED de Alto Impacto",
        category: "Digital & LED",
        location: "Corredor YPF / Acceso Principal",
        caption:
            "Tecnología LED de última generación con brillo adaptativo diurno y nocturno para campañas dinámicas de alto impacto.",
    },
    {
        id: "prem-2",
        type: "photo",
        src: "/via-publica/pantalla-transluminada-v2.jpeg",
        title: "Pantalla Transluminada McDonald’s",
        category: "Backlight 24H",
        location: "Ruta Provincial 58",
        caption:
            "Caja retroiluminada de gran formato con máxima fidelidad cromática y legibilidad continua durante las 24 horas.",
    },
    {
        id: "prem-3",
        type: "photo",
        src: "/via-publica/terraza-amar-azul.jpeg",
        title: "Terraza Gran Formato",
        category: "Gran Escala",
        location: "Cruce Comercial Estratégico",
        caption:
            "Dominio visual en altura sobre esquina de alto tránsito vehicular, diseñado para recordación masiva de marca.",
    },
    {
        id: "prem-vid-1",
        type: "video",
        src: "https://youtube.com/shorts/IePhifBJpa4?feature=share",
        orientation: "vertical",
        title: "Marquesina con Iluminación",
        category: "Video · Producción & Iluminación",
        location: "Taller de Producción",
        caption:
            "Fabricación de marquesina iluminada, con terminaciones cuidadas y una presencia visual diseñada para destacar de día y de noche.",
    },
    {
        id: "prem-vid-2",
        type: "video",
        src: "https://youtube.com/shorts/MIW6nF18D2A?feature=share",
        orientation: "vertical",
        title: "Ploteo de Alta Calidad · Fast Truck",
        category: "Video · Ploteo & Branding",
        location: "Puesto Fast Truck",
        caption:
            "Ploteo de alta calidad para el puesto Fast Truck, con colores vibrantes y una gráfica que potencia la identidad de marca.",
    },
    {
        id: "prem-vid-3",
        type: "video",
        src: "https://youtube.com/shorts/2NzF8jxk9NA?feature=share",
        orientation: "vertical",
        title: "Cartelería con Lonas de Alto Impacto",
        category: "Video · Impresión en Gran Formato",
        location: "Local Comercial",
        caption:
            "Lonas impresas en alta calidad para cartelería de gran formato, con colores intensos y una presencia que atrae todas las miradas.",
    },
];

/**
 * Hitos de la historia de Zona Urbana (Template "Nuestro Equipo").
 */
export const HISTORY_MILESTONES: HistoryMilestone[] = [
    {
        year: "2008",
        badge: "El Origen",
        title: "Nace Zona Urbana",
        description:
            "Nuestro nombre nace en el año 2008 con un objetivo claro: disfrutar de nuestra pasión y hacer de la comunicación visual un oficio cuidado al detalle.",
    },
    {
        year: "Taller",
        badge: "Infraestructura Propia",
        title: "Expansión Gráfica y Herrería",
        description:
            "Crecimos tanto en vía pública como en nuestro taller gráfico, sumando impresoras de gran formato Roland 1,60 m, corte de vinilo Roland 1,20 m, letras corpóreas, pantógrafo CNC y un taller de herrería de 200 m².",
    },
    {
        year: "Digital",
        badge: "Innovación",
        title: "Salto a Pantallas LED",
        description:
            "Incorporamos publicidad digital con pantallas LED de última generación, ofreciendo soluciones dinámicas y de alto impacto visual adaptadas a las tendencias actuales.",
    },
    {
        year: "Hoy",
        badge: "Compromiso",
        title: "Pasión en Cada Producto Final",
        description:
            "Unimos la imaginación de cada cliente con nuestras creaciones para dar respuestas rápidas, efectivas y duraderas, trasladando lo que disfrutamos hacer a cada instalación.",
    },
];

export const TEAM_CAPABILITIES: TeamCapability[] = [
    {
        title: "Taller de Herrería",
        metric: "200 m²",
        description: "Fabricación propia de estructuras metálicas, columnas, marquesinas y soportes viales.",
    },
    {
        title: "Impresión Gran Formato",
        metric: "Roland 1,60 m",
        description: "Alta definición en lonas frontlight, backlight, vinilos y gráfica vehicular.",
    },
    {
        title: "Corte & CNC",
        metric: "Roland 1,20 m + CNC",
        description: "Precisión milimétrica para letras corpóreas, señalética y piezas especiales.",
    },
    {
        title: "Trayectoria",
        metric: "Desde 2008",
        description: "Más de 18 años transformando marcas en hitos urbanos con equipo y flota propia.",
    },
];

/**
 * Fotos y videos del equipo, taller y operativos en campo para "Nuestro Equipo".
 */
export const TEAM_MEDIA: MediaShowcaseItem[] = [
    {
        id: "team-1",
        type: "photo",
        src: "/equipo/equipo-1.jpeg",
        title: "Equipo Técnico Zona Urbana",
        category: "Nuestro Equipo",
        location: "Ezeiza & Territorio",
        caption:
            "Profesionales dedicados a la fabricación, gráfica y montaje de cada proyecto.",
    },
    {
        id: "team-2",
        type: "photo",
        src: "/equipo/equipo-2.jpeg",
        title: "Trabajo en Taller & Producción",
        category: "Taller Propio",
        location: "Trieste 110, Ezeiza",
        caption:
            "Preparación de piezas, estructuras y terminaciones en nuestras instalaciones.",
    },
    {
        id: "team-3",
        type: "photo",
        src: "/equipo/equipo-3.jpeg",
        title: "Operativo en Campo",
        category: "Equipo en Campo",
        location: "En Territorio",
        caption:
            "Coordinación técnica y montaje seguro en cada punto estratégico.",
    },
    {
        id: "team-4",
        type: "photo",
        src: "/equipo/equipo-4.jpeg",
        title: "Instalación & Detalle",
        category: "Equipo en Campo",
        location: "Zona Sur / AMBA",
        caption:
            "Atención minuciosa en cada colocación para garantizar durabilidad y estética.",
    },
    {
        id: "team-5",
        type: "photo",
        src: "/equipo/equipo-5.jpeg",
        title: "Montaje en Obra",
        category: "Equipo en Campo",
        location: "Proyecto Comercial",
        caption:
            "Nuestro equipo trabajando en la instalación final hasta la entrega.",
    },
    {
        id: "team-6",
        type: "photo",
        src: "/equipo/equipo-6.jpeg",
        title: "Compromiso en Cada Proyecto",
        category: "Nuestro Equipo",
        location: "Zona Urbana",
        caption:
            "Pasión por el oficio trasladada al producto final en cada obra.",
    },
    /* Videos de Nuestro Equipo (descomentar cuando estén subidos a YouTube)
    {
        id: "team-vid-1",
        type: "video",
        src: "https://youtube.com/shorts/REEMPLAZAR_ID_3",
        poster: "/equipo/equipo-2.jpeg",
        orientation: "vertical",
        title: "Un Día en Nuestro Taller",
        category: "Video · Backstage Taller",
        location: "Trieste 110, Ezeiza",
        caption:
            "Recorrido por el taller de herrería, pantógrafo CNC e impresión Roland donde nace cada proyecto.",
        isVideoSlot: true,
    },
    {
        id: "team-vid-2",
        type: "video",
        src: "https://youtube.com/shorts/REEMPLAZAR_ID_4",
        poster: "/equipo/equipo-1.jpeg",
        orientation: "vertical",
        title: "Equipo Técnico en Obra",
        category: "Video · Instalaciones",
        location: "En Territorio",
        caption:
            "Nuestro equipo trabajando en el montaje final, cuidando cada detalle hasta la entrega.",
        isVideoSlot: true,
    },
    */
];
