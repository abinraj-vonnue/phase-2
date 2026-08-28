import type { ReactNode } from "react";
import "./Badge.css";
import type { ProjectStatus } from "../../types/project";
import type { Tag } from "../../types/issue";

interface BadgeProps {
    children: ReactNode;
    variant?: "default" | "success" | "warning" | ProjectStatus | Tag["type"];
}
export function Badge({ children, variant = "default" }: BadgeProps) {
    return <span className={`badge badge--${variant}`}>{children}</span>;
}
