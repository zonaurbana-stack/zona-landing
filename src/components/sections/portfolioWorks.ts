export type Work = {
    src: string;
    caption: string;
    video?: string; // Ruta al clip local. La foto sirve de portada.
};

export const portfolioWorks: Record<"Producción" | "Vía pública", Work[]> = {
    "Producción": [
        { src: "/negocios-ploteos/nego.jpeg", caption: "Letras corpóreas de Sancor Seguros" },
        { src: "/negocios-ploteos/marque2.jpeg", caption: "Marquesina iluminada sobre madera" },
        { src: "/impresion/imprex2.jpeg", caption: "Ploteo integral de colectivo" },
        { src: "/negocios-ploteos/marque3.jpeg", caption: "Cartel exterior de Sancor Seguros" },
        { src: "/impresion/arqui1.jpeg", caption: "Letras para Aeropuertos Argentina 2000" },
        { src: "/negocios-ploteos/nego2.jpeg", caption: "Frente luminoso de farmacia" },
        { src: "/impresion/impre.jpeg", caption: "Gráfica de orientación en estacionamiento" },
        { src: "/negocios-ploteos/accion.jpeg", caption: "Instalación de gráfica en interior" },
        { src: "/negocios-ploteos/nego1.jpeg", caption: "Armado de letras en el taller" },
        { src: "/senaletica/farma.jpeg", caption: "Marquesina de farmacia en esquina" },
        { src: "/senaletica/seña9.jpeg", caption: "Gráfica mural de interior" },
        { src: "/negocios-ploteos/marque5.jpeg", caption: "Letras iluminadas en el taller" },
        { src: "/negocios-ploteos/cartelnego.jpeg", caption: "Cartel saliente luminoso" },
        { src: "/negocios-ploteos/marque1.jpeg", caption: "Identidad visual en acceso comercial" },
        { src: "/negocios-ploteos/marque4.jpeg", caption: "Cartelería de Corona" },
        { src: "/negocios-ploteos/tristan.jpeg", caption: "Señalización de acceso" },
        { src: "/senaletica/seña13.jpeg", caption: "Montaje de gráfica en vidriera" },
        { src: "/senaletica/seña8.jpeg", caption: "Gráfica de local en aeropuerto" },
        { src: "/senaletica/seña6.jpeg", caption: "Señalización de pasillo" },
        { src: "/impresion/impre5.jpeg", caption: "Aplicación de vinilo en altura" },
        { src: "/impresion/imprex3.jpeg", caption: "Cerramiento gráfico de obra" },
        { src: "/negocios-ploteos/marque7.jpeg", caption: "Preparación de gráfica en taller" },
        { src: "/impresion/imprexx.jpeg", caption: "Impresión de gran formato" },
        { src: "/impresion/impre2.jpeg", caption: "Gráfica de piso" },
    ],
    "Vía pública": [
        { src: "/via-publica/mono4.jpeg", caption: "Cartel iluminado de gran formato" },
        { src: "/via-publica/automostaza.jpg", caption: "Campaña de Mostaza en gran formato" },
        { src: "/via-publica/pantalla.jpg", caption: "Pantalla urbana de noche" },
        { src: "/via-publica/m3.jpeg", caption: "Monoposte al atardecer" },
        { src: "/via-publica/refuj2.jpg", caption: "Refugio iluminado" },
        { src: "/via-publica/cartepubli.jpeg", caption: "Campaña en acceso vial" },
        { src: "/via-publica/terraza-amar-azul.jpeg", caption: "Cartelería de Amar Azul en terraza" },
        { src: "/via-publica/gran1.jpeg", caption: "Cartel panorámico en ruta" },
        { src: "/senaletica/seña3.jpeg", caption: "Cartelería del Aeropuerto Internacional de Ezeiza" },
        { src: "/via-publica/pantalla-led-ypf-v2.jpeg", caption: "Pantalla LED sobre estación de servicio" },
        { src: "/via-publica/mono2.jpeg", caption: "Publicidad de gran formato en ruta" },
        { src: "/via-publica/trocha.jpeg", caption: "Letras de acceso a Paseo La Trocha" },
        { src: "/via-publica/mac3.jpeg", caption: "Publicidad iluminada en vereda" },
        { src: "/via-publica/mac2.jpeg", caption: "Cartel urbano al atardecer" },
        { src: "/via-publica/zonanoche.jpg", caption: "Gigantografía iluminada entre árboles" },
        { src: "/via-publica/m1.jpeg", caption: "Cartel junto a la avenida" },
        { src: "/via-publica/mono3.jpeg", caption: "Publicidad en altura" },
        { src: "/via-publica/refuj.jpeg", caption: "Refugio con gráfica lateral" },
    ],
};
