import React from "react";
import "./Rotate.css";

type asset = {
    img: string;
};
export default function RotateMid({ img }: asset) {
    return (
        <div data-text style={{ ["--r" as string]: 5 }} className="glass">
            <img src={img} alt="" width={150} />
        </div>
    );
}
