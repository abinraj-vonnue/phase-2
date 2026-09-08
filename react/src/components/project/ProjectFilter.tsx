import type { Dispatch, SetStateAction } from "react";
import { projectStatuses, type Project } from "../../types/project";
// import { StatusFilterBtn } from "../ui/StatusFilterButton";
import "./ProjectFilter.css";
import { RotateCcw } from "lucide-react";
import { FilterButton } from "../ui/FilterButton";
export interface ProjectFilterProps {
    statusFilter: Project["status"][];
    setStatusFilter: Dispatch<SetStateAction<Project["status"][]>>;
}
export function ProjectFilter({
    statusFilter,
    setStatusFilter,
}: ProjectFilterProps) {
    return (
        <div className="project-filters">
            <button
                onClick={() => setStatusFilter([])}
                className="filter-button reset "
                aria-label="Reset filters"
            >
                <RotateCcw />
            </button>
            {projectStatuses.map((status) => (
                <FilterButton
                    active={statusFilter.includes(status)}
                    value={status}
                    key={status}
                    setFilter={setStatusFilter}
                >
                    {status}
                </FilterButton>
            ))}
        </div>
    );
}
