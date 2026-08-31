import type { Dispatch, ReactNode, SetStateAction } from "react";
import "./FilterButton.css";
interface FilterButtonProps<T extends string> {
    children: ReactNode;
    value: T;
    active: boolean;
    setFilter: Dispatch<SetStateAction<T[]>>;
}

export function FilterButton<T extends string>({
    children,
    value,
    active,
    setFilter,
}: FilterButtonProps<T>) {
    return (
        <button
            className={`filter-button ${value}-status ${active ? "on" : ""}`}
            onClick={() => {
                setFilter((prev) =>
                    prev.includes(value)
                        ? prev.filter((item) => item !== value)
                        : [...prev, value]
                );
            }}
        >
            {children}
        </button>
    );
}
