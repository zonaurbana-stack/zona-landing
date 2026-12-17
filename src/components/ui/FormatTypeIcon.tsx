import { createElement } from "react";
import { getFormatIcon } from "./formatIcons";

interface FormatTypeIconProps {
    type: string;
    className?: string;
    strokeWidth?: number;
}

export function FormatTypeIcon({
    type,
    className,
    strokeWidth,
}: FormatTypeIconProps) {
    return createElement(getFormatIcon(type), { className, strokeWidth });
}
