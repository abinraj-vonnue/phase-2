import "./Avatar.css";
interface AvatarProps {
    src: string;
    alt?: string;
}
export function Avatar({ src, alt = "User avatar" }: AvatarProps) {
    return <img className="avatar" src={src} alt={alt} />;
}
