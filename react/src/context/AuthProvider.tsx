import { useEffect, useState, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";

interface AuthProviderProps {
    children: ReactNode;
}
export function AuthProvider({ children }: AuthProviderProps) {
    const [token, setToken] = useState<string | null>(
        localStorage.getItem("token")
    );
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const login = (token: string) => {
        localStorage.setItem("token", token);
        console.log(localStorage.getItem("token"));
        setToken(token);
        setIsAuthenticated(true);
    };
    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
        setIsAuthenticated(false);
    };
    useEffect(() => {
        const verifyToken = async () => {
            if (!token) {
                setLoading(false);
                return;
            }
            try {
                const response = await fetch(
                    `${import.meta.env.VITE_BACKEND_URL}/api/auth/me`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                if (!response.ok) {
                    throw new Error("Invalid token");
                }
                const { data } = await response.json();

                setIsAuthenticated(true);
                setUser(data);
            } catch (e) {
                console.log("login error ", e);
                localStorage.removeItem("token");
                setToken(null);
                setUser(null);
                setIsAuthenticated(false);
            } finally {
                setLoading(false);
            }
        };
        void verifyToken();
    }, [token]);
    return (
        <AuthContext.Provider
            value={{ token, user, login, logout, isAuthenticated, loading }}
        >
            {children}{" "}
        </AuthContext.Provider>
    );
}
