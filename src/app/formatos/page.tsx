import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import styles from "./formatos.module.css";
import { getBillboardFormats } from "@/lib/formats";

export const metadata = { title: "Formatos de publicidad en vía pública | Zona Urbana" };

const examples: Record<string, { photo: string; alt: string }> = {
    cartelera_simple: {
        photo: "/via-publica/carteleria-mostaza.jpeg",
        alt: "Cartel de Auto Mostaza con iluminación frontal",
    },
    pantalla_trasnluminada: {
        photo: "/via-publica/pantalla-transluminada.jpeg",
        alt: "Pantalla transluminada con publicidad de McDonald’s junto a la ruta provincial 58",
    },
    columna: {
        photo: "/via-publica/columna.jpeg",
        alt: "Columna publicitaria de McDonald’s en el cantero central frente a Coto",
    },
    medianera: {
        photo: "/via-publica/medianera.jpeg",
        alt: "Publicidad en la medianera de un edificio sobre una avenida comercial",
    },
    terraza: {
        photo: "/via-publica/terraza-amar-azul.jpeg",
        alt: "Cartel de Amar Azul y Damas Gratis en la terraza de un supermercado",
    },
    refugio: {
        photo: "/via-publica/refuj2.jpg",
        alt: "Refugio publicitario iluminado en Canning",
    },
    pantalla_led: {
        photo: "/via-publica/pantalla-led-ypf.jpeg",
        alt: "Pantalla LED sobre un local con una campaña de YPF y la selección argentina",
    },
};

export default async function FormatsPage() {
    const formats = await getBillboardFormats();
    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <header className={styles.header}>
                    <div className={styles.intro}>
                        <h1>Formatos</h1>
                        <div>
                            <p>Publicidad en vía pública</p>
                            <Link href="/#mapa">Ver mapa de cobertura <span aria-hidden="true">↗</span></Link>
                        </div>
                    </div>
                </header>
                <ul className={styles.gallery}>
                    {formats.map(({ type, label, count }, index) => {
                        const example = examples[type];
                        return (
                            <li key={type}>
                                {example && (
                                    <div className={styles.frame}>
                                        <Image src={example.photo} alt={example.alt} fill
                                            sizes={index === 0 ? "(max-width: 700px) 100vw, 68vw" : "(max-width: 700px) 100vw, 50vw"}
                                            priority={index === 0} className={styles.photo} />
                                    </div>
                                )}
                                <div className={styles.caption}>
                                    <h2>{label}</h2>
                                    <p>{count} {count === 1 ? "unidad" : "unidades"}</p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </main>
            <Footer />
        </>
    );
}
