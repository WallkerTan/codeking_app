import { ChevronDown } from "lucide-react";
import "./Select.css";
import { useEffect, useRef, useState } from "react";
import { useAppDispatch } from "../../hook/useCustomRedux";
type select = {
    content?: string;
    option?: string[];
    className?: string;
    onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
};

export default function Select1({
    content = "Select",
    option = ["one", "two", "three"],
    className,
    onClick,
}: select) {
    const dispatch = useAppDispatch;
    const [showOption, setShow] = useState<boolean>(false);
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const handalClickOutside = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setShow(false);
            }
        };

        document.addEventListener("mousedown", handalClickOutside);
        return () => document.addEventListener("mousedown", handalClickOutside);
    }, [dispatch]);
    return (
        <div className={`relative ${className}`} ref={ref} onClick={onClick}>
            <div
                className="flex text-white items-center cursor-pointer"
                onClick={() => setShow(!showOption)}
            >
                <div>{content}</div>
                <div>
                    <ChevronDown />
                </div>
            </div>
            {showOption && (
                <div className="optioncss flex flex-col absolute top-7 bg-white border-1">
                    {option.map((e, index) => (
                        <div
                            key={index}
                            className="opthv px-2 py-1 cursor-pointer"
                        >
                            {e}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
