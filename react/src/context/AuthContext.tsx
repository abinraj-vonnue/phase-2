import { createContext } from "react";
import type { AuthUser } from "../types/auth";

interface AuthContextValue {
    token: string | null;
    user: AuthUser | null;
    isAuthenticated: boolean;
    loading: boolean;
    login: (token: string) => void;
    logout: () => void;
}
export const AuthContext = createContext<AuthContextValue | null>(null);
