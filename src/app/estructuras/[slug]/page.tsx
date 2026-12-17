import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StructureDetailView } from "@/components/structures/StructureDetailView";
import { parsePublicStructureList } from "@/lib/structures/schemas";

export const metadata = {
    title: "Propuesta comercial | Zona Urbana",
    robots: { index: false, follow: false },
    referrer: "no-referrer" as const,
};

export default async function ProposalPage({ params, searchParams }: {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ ficha?: string }>;
}) {
    const { slug } = await params;
    if (!/^[a-f0-9]{32}$/.test(slug)) notFound();
    const base = process.env.ZONA_PROS_API_URL?.replace(/\/$/, "");
    if (!base) throw new Error("Falta configurar la conexión con Zona Pros.");
    const response = await fetch(`${base}/api/v1/proposals/${slug}`, { cache: "no-store" });
    if (response.status === 404) notFound();
    if (!response.ok) throw new Error("No se pudo cargar la propuesta.");
    const data: unknown = await response.json();
    if (!data || typeof data !== "object" || !("structures" in data) || !("name" in data)
        || typeof data.name !== "string" || !Array.isArray(data.structures)) {
        throw new Error("Respuesta de propuesta inválida.");
    }
    const cards = parsePublicStructureList(data.structures);
    const { ficha } = await searchParams;
    const selected = ficha === undefined ? cards[0] : cards.find(card => String(card.id) === ficha);
    if (!selected) notFound();

    return <>
        <Navbar />
        <main className="pt-32 bg-surface-sunken text-white">
            <header className="mx-auto max-w-[1440px] px-4 md:px-8">
                <h1 className="inline-flex max-w-full items-center gap-4 rounded-lg border-2 border-white/80 px-4 py-3 font-sans text-xl font-semibold uppercase leading-tight tracking-wide text-white sm:px-6 sm:text-3xl">
                    <ArrowUpRight aria-hidden="true" className="size-7 shrink-0 text-brand-blue sm:size-9" />
                    {data.name}
                </h1>
                {cards.length > 1 && <nav aria-label="Fichas de la propuesta" className="mt-6 flex flex-wrap gap-4">
                    {cards.map(card => <Link key={card.id} href={`?ficha=${card.id}`}
                        aria-current={card.id === selected.id ? "page" : undefined}
                        className="underline underline-offset-4 aria-[current=page]:font-bold">{card.name}</Link>)}
                </nav>}
            </header>
            <StructureDetailView key={selected.id} structure={selected} related={[]} showBackLink={false} />
        </main>
        <Footer />
    </>;
}
