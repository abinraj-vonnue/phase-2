import type { Profile } from "../types/profile";

interface ProfileProps {
    profile: Profile;
}

export function Profile({ profile }: ProfileProps) {
    return <div className="profile">{profile.name}</div>;
}
