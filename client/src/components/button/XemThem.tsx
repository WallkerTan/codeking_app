import "./XemThem.css";
type btn = {
    content?: string;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
};
export default function XemThem({ content = "xem them", onClick }: btn) {
    return (
        <button className="buttonz" onClick={onClick}>
            <span className="button_lg">
                <span className="button_sl" />
                <span className="button_text">{content}</span>
            </span>
        </button>
    );
}
