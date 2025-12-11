import React from "react";
import "./Rotate.css";

type asset = {
    img: string;
};
export default function RotateLeft({ img }: asset) {
    return (
        <div data-text style={{ ["--r" as string]: -15 }} className="glass">
            <img src={img} alt="" width={250} height={1}/>
        </div>
    );
}
