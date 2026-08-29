import "./Searchbar.css";
import { Search } from "lucide-react";
interface SearchBarProps {
    query: string;
    setQuery: (value: string) => void;
    placeholder?: string;
}
export function SearchBar({
    query,
    setQuery,
    placeholder = "Search here...",
}: SearchBarProps) {
    return (
        <div className="search-container">
            <input
                className="searchbar"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
            />
            <Search className="search-icon" />
        </div>
    );
}
