import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from "react";
import "./AddButton.css";
interface AddButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    onClick?: MouseEventHandler;
}
export function AddButton({ children, onClick = () => {} }: AddButtonProps) {
    return (
        <button className="addButton" onClick={onClick}>
            {children}
        </button>
    );
}
