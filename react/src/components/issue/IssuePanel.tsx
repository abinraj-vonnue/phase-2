import type { Dispatch, SetStateAction } from "react";
import type { Issue } from "../../types/issue";
import { FilterButton } from "../ui/FilterButton";
import "./IssuePanel.css";
import { issuePriority, issueStates } from "../../types/issue";
import { SearchBar } from "../search/Searchbar";
interface IssuePanelProps {
    issues: Issue[];
    stateFilter: Issue["state"][];
    priorityFilter: Issue["priority"][];
    sortBy: string;
    setQuery: Dispatch<SetStateAction<string>>;
    setStateFilter: Dispatch<SetStateAction<Issue["state"][]>>;
    setPriorityFilter: Dispatch<SetStateAction<Issue["priority"][]>>;
    setSortBy: Dispatch<SetStateAction<string>>;
    query: string;
}
export function IssuePanel({
    issues,
    stateFilter,
    priorityFilter,
    sortBy,
    query,
    setQuery,
    setStateFilter,
    setPriorityFilter,
    setSortBy,
}: IssuePanelProps) {
    return (
        <div className="issue-panel">
            <SearchBar
                query={query}
                setQuery={setQuery}
                placeholder="search issues..."
            />
            <div className="filter-options">
                {issueStates.map((state) => (
                    <FilterButton
                        key={state}
                        value={state}
                        active={stateFilter.includes(state)}
                        setFilter={setStateFilter}
                    >
                        {state} : {<CountIssue issues={issues} state={state} />}
                    </FilterButton>
                ))}
                <span className="line"></span>
                {issuePriority.map((priority) => (
                    <FilterButton
                        key={priority}
                        value={priority}
                        active={priorityFilter.includes(priority)}
                        setFilter={setPriorityFilter}
                    >
                        {priority}
                    </FilterButton>
                ))}
                <span className="line"></span>
                <select
                    className="filter-button"
                    name="sort"
                    id="sort-issue"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                >
                    <option value="due-asc">Due Date: Soonest</option>
                    <option value="due-desc">Due Date: Latest</option>
                    <option value="title-asc">Title: A-Z</option>
                    <option value="title-desc">Title: Z-A</option>
                </select>
            </div>
        </div>
    );
}
interface countIssueProp {
    issues: Issue[];
    state: Issue["state"];
}

function CountIssue({ issues, state }: countIssueProp) {
    const count = issues.filter((issue) => issue.state === state).length;
    return <span>{count}</span>;
}
