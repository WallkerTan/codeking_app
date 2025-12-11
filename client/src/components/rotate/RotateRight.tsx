import React from "react";
import "./Rotate.css";

type asset = {
    img: string;
};
export default function RotateRight({ img }: asset) {
    return (
        <div data-text style={{ ["--r" as string]: 25 }} className="glass">
            <img src={img} alt="" width={150} />
        </div>
    );
}
