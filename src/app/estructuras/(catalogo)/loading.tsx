import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function EstructurasLoading() {
    return (
        <div className="flex min-h-screen flex-col bg-brand-dark text-white">
            <Navbar />
            <main className="flex-1">
                <section className="pt-32 pb-14 md:pt-40 md:pb-16 bg-surface-sunken border-b border-white/10">
                    <div className="max-w-[1440px] mx-auto px-4 md:px-8 space-y-4">
                        <div className="h-4 w-36 rounded bg-white/10 animate-pulse" />
                        <div className="h-12 w-full max-w-2xl rounded bg-white/10 animate-pulse" />
                        <div className="h-5 w-full max-w-xl rounded bg-white/10 animate-pulse" />
                    </div>
                </section>

                <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-10 space-y-8">
                    <div className="h-28 rounded-2xl bg-surface-raised border border-white/10 animate-pulse" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {Array.from({ length: 6 }).map((_, idx) => (
                            <div
                                key={idx}
                                className="rounded-2xl bg-surface-raised border border-white/10 overflow-hidden"
                            >
                                <div className="aspect-[16/10] bg-white/5 animate-pulse" />
                                <div className="p-5 space-y-3">
                                    <div className="h-3 w-24 rounded bg-white/10 animate-pulse" />
                                    <div className="h-5 w-3/4 rounded bg-white/10 animate-pulse" />
                                    <div className="h-8 w-full rounded bg-white/10 animate-pulse mt-4" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
