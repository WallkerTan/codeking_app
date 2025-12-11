import React, { useEffect, useRef } from "react";
import "./LoginForm.css";
import { X } from "lucide-react";

import Select1 from "./../selectOption/Select1";
import { useAppDispatch } from "../../hook/useCustomRedux";
import { setLoginSlice } from "../../store/slice/LoginSlice";
export default function LoginForm() {
    const ref = useRef<HTMLDivElement>(null);
    const dispatch = useAppDispatch();
    useEffect(() => {
        const handalHide = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                dispatch(setLoginSlice({ show: false }));
            }
        };
        document.addEventListener("mousedown", handalHide);
        return () => document.addEventListener("mousedown", handalHide);
    }, [dispatch]);
    return (
        <div
            ref={ref}
            className="slide-in-right z-1 shadow-md h-[100vh] w-[30vw] flex flex-col absolute top-0 right-0"
        >
            <div className="login wrap">
                <div className="flex justify-end">
                    <X
                        className="cursor-pointer "
                        onClick={() => dispatch(setLoginSlice({ show: false }))}
                    />
                </div>

                <div className=" flex justify-start items-end font-sriracha">
                    <div className="ckcss text-6xl">CODEKING</div>
                    <div className="ckcss text-2xl">club</div>
                </div>
                <div className="h1">Đăng nhập</div>
                <Select1
                    content="vai trò"
                    className="text-black"
                    option={["Thành viên", "CTSV"]}
                />
                <input
                    pattern="^([a-zA-Z0-9_\-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([a-zA-Z0-9\-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\]?)$"
                    placeholder="Email"
                    id="email"
                    name="email"
                    type="text"
                />
                <input
                    placeholder="Password"
                    id="password"
                    name="password"
                    type="password"
                />
                <input defaultValue="Đăng nhập" className="btn" type="submit" />
            </div>
        </div>
    );
}
