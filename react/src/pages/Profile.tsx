import { useDocumentTitle } from "../hooks/useDocumentTitle";
import type { Profile } from "../types/profile";

interface ProfileProps {
    profile: Profile;
}

export function Profile({ profile }: ProfileProps) {
    useDocumentTitle("Profile | FlowBase");
    return <div className="profile">{profile.name}</div>;
}
