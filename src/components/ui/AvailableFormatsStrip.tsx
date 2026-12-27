import { BillboardFormat } from "@/lib/formats";
import { getFormatIcon } from "@/components/ui/formatIcons";

interface AvailableFormatsStripProps {
    formats: BillboardFormat[];
}

export function AvailableFormatsStrip({ formats }: AvailableFormatsStripProps) {
    if (!formats || formats.length === 0) return null;

    const totalCount = formats.reduce((sum, f) => sum + f.count, 0);

    return (
        <div>
            <h2 className="font-display text-xl font-semibold text-white">{totalCount} formatos activos</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                {formats.map((item) => {
                    const Icon = getFormatIcon(item.type);
                    return (
                        <li key={item.type} className="flex items-center gap-2 text-sm text-white/85">
                            <Icon aria-hidden="true" className="size-4 shrink-0 text-white/65" strokeWidth={1.5} />
                            <span>{item.label}</span>
                            <span className="font-semibold tabular-nums text-white">{item.count}</span>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
