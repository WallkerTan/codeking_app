import "./LinerBtn.css";
type btn = {
    content?: string;
    className?: string;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
};
export default function LinerBtn({
    content = "button",
    className,
    onClick,
}: btn) {
    return (
        <button className={`btn ${className}`} onClick={onClick}>
            {content}
        </button>
    );
}
