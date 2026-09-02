import type { HTMLAttributes } from "react";

interface BarDividerProps extends HTMLAttributes<HTMLDivElement> {
    orientation?: "horizontal" | "vertical";
}
export function BarDivider({ orientation = "horizontal" }: BarDividerProps) {
    return (
        <div className={`bar-divider ${orientation}`}>
            <div className="bar-top"></div>
            <span>OR</span>
            <div className="bar-bottom"></div>
        </div>
    );
}
