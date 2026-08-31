import { useState } from "react";
import "./IssueModal.css";
import { AddButton } from "../ui/AddButton";
import type { Dispatch, FormEvent, KeyboardEvent, SetStateAction } from "react";
import type { Issue, IssuePriority } from "../../types/issue";
import type { Project } from "../../types/project";

interface IssueModalProps {
    isOpen: boolean;
    setIsOpen: Dispatch<SetStateAction<boolean>>;
    onAddIssue: (issue: Issue) => void;
    projects: Project[];
}

export function IssueModal({
    setIsOpen,
    isOpen,
    onAddIssue,
    projects,
}: IssueModalProps) {
    const [tags, setTags] = useState<string[]>([]);
    const [tagInput, setTagInput] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState<IssuePriority>("medium");
    const [due, setDue] = useState("");

    const [projectId, setProjectId] = useState("");
    const [projectSearch, setProjectSearch] = useState("");
    const [isProjectOpen, setIsProjectOpen] = useState(false);

    const filteredProjects = projects.filter((project) =>
        project.name.toLowerCase().includes(projectSearch.toLowerCase())
    );

    function handleTagKeyDown(e: KeyboardEvent<HTMLInputElement>) {
        if (e.key === "Enter" && tagInput.trim()) {
            e.preventDefault();
            const tag = tagInput.trim();
            if (!tags.includes(tag)) {
                setTags([...tags, tag]);
            }
            setTagInput("");
        }
    }
    function removeTag(tag: string) {
        setTags(tags.filter((t) => t !== tag));
    }
    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const newIssue: Issue = {
            id: crypto.randomUUID(),
            projectId,
            title,
            description,
            issuer: "current-user",
            opened_on: new Date(),
            due_on: new Date(due),
            state: "open",
            priority,
            tags,
        };
        onAddIssue(newIssue);
        setIsOpen(false);
    }
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowIso = tomorrow.toISOString().split("T")[0];
    return (
        isOpen && (
            <div className="modal-overlay">
                <div className="issue-modal-container">
                    <h1>Create New Issue</h1>
                    <button
                        className="close-btn"
                        onClick={() => setIsOpen(false)}
                    >
                        X
                    </button>
                    <form
                        action=""
                        className="issue-modal"
                        onSubmit={handleSubmit}
                    >
                        <div className="float-input title input-section">
                            <label htmlFor="issue-title" className="float">
                                Title
                            </label>
                            <input
                                onChange={(e) => setTitle(e.target.value)}
                                type="text"
                                id="issue-title"
                                required
                            />
                        </div>
                        <div className="priority input-section">
                            <label htmlFor="priotity-select">Priority</label>
                            <select
                                name="priority"
                                id="priority-select"
                                value={"medium"}
                                required
                                onChange={(e) =>
                                    setPriority(e.target.value as IssuePriority)
                                }
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                                <option value="urgent">Urgent</option>
                            </select>
                        </div>
                        <div className="float-input projectName-input input-section project-selector">
                            <label htmlFor="project-search">Project</label>
                            <input
                                type="text"
                                id="project-search"
                                placeholder="Search project.."
                                value={projectSearch}
                                onChange={(e) => {
                                    setProjectSearch(e.target.value);

                                    setIsProjectOpen(true);
                                }}
                                onFocus={() => setIsProjectOpen(true)}
                                required
                            />
                            {isProjectOpen && (
                                <div className="project-options">
                                    {filteredProjects.map((project) => (
                                        <button
                                            className="project-name-button"
                                            key={project.id}
                                            onClick={() => {
                                                setProjectId(project.id);
                                                setProjectSearch(project.name);
                                                setIsProjectOpen(false);
                                            }}
                                        >
                                            {project.name}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className="float-input description input-section">
                            <textarea
                                onChange={(e) => setDescription(e.target.value)}
                                id="issue-title"
                                placeholder="description.."
                            />
                        </div>
                        <div className="due-date input-section">
                            <label htmlFor="due-date" id="due-label">
                                Due On
                            </label>
                            <input
                                type="date"
                                name="due-date"
                                id="due-date"
                                required
                                min={tomorrowIso}
                                onChange={(e) => setDue(e.target.value)}
                            />
                        </div>
                        <div className="tag-field">
                            <label htmlFor="tag-input">Tags</label>
                            <div className="tags-container">
                                {tags.map((tag) => (
                                    <span key={tag} className="tag">
                                        {tag}
                                        <button
                                            type="button"
                                            onClick={() => removeTag(tag)}
                                        >
                                            X
                                        </button>
                                    </span>
                                ))}
                            </div>
                            <input
                                type="text"
                                id="tag-input"
                                placeholder={tags.length ? "" : "Add tags.."}
                                value={tagInput}
                                onChange={(e) => setTagInput(e.target.value)}
                                onKeyDown={handleTagKeyDown}
                            />
                        </div>
                        <div className="form-buttons">
                            <AddButton type="submit">Add Issue + </AddButton>
                        </div>
                    </form>
                </div>
            </div>
        )
    );
}
