import React from "react";
import logo1 from "../../assets/codekinglogo1-removebg-preview.png";
export default function Catchphrase() {
    return (
        <div className="flex items-center ">
            <img src={logo1} alt="" className="" width={100} />
            <div className="font-sriracha">
                <div>CODEKING</div>
                <div>Learn . Code . Grow</div>
            </div>
        </div>
    );
}
