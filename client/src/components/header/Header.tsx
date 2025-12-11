import React, { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import Select1 from "../selectOption/Select1";
import LinerBtn from "../button/LinerBtn";
import "./header.css";
import { useAppDispatch } from "./../../hook/useCustomRedux";
import { setLoginSlice } from "../../store/slice/LoginSlice";
import Catchphrase from './../logo/Catchphrase';
export default function Header() {
    const [searchWidth, setWSearch] = useState<boolean>(false);
    const refSearch = useRef<HTMLDivElement>(null);
    const dispatch = useAppDispatch();
    const handalLogin = () => {
        dispatch(setLoginSlice({ show: true }));
    };

    useEffect(() => {
        const handalClickOutside = (e: MouseEvent) => {
            if (
                refSearch.current &&
                !refSearch.current.contains(e.target as Node)
            ) {
                setWSearch(false);
            }
        };
        document.addEventListener("mousedown", handalClickOutside);
        return () => document.addEventListener("mousedown", handalClickOutside);
    }, [dispatch]);
    return (
        <div className="bgimg z-1 swing-in-top-fwd w-full h-[10%] bg-red-500 flex justify-between items-center sticky top-0">
            <Catchphrase />
            <div className=" flex items-center gap-2 mr-4">
                <div className="flex  gap-5 p-2">
                    <div className="text-white cursor-pointer">Trang chủ</div>
                    <Select1 content="Tin tức & sự kiện" />
                    <Select1 content="Tuyển sinh" />
                    <Select1 content="Khoa học công nghệ" />
                    <Select1 content="Sinh viên" />
                </div>
                <div
                    className="flex items-center gap-3 relative"
                    ref={refSearch}
                >
                    <input
                        type="text"
                        name=""
                        id=""
                        className={`bginp ${
                            searchWidth ? "w-55" : "w-7"
                        } rounded-2xl px-2 border-2 border-[#e139ff] text-white outline-none flex justify-center`}
                    />
                    <div
                        className="w-7 h-7 flex justify-center items-center rounded-[50%] bg-white border-2 border-[#e139ff] absolute right-0"
                        onClick={() => setWSearch(!searchWidth)}
                    >
                        <Search
                            className="text-[#e139ff] cursor-pointer"
                            size={20}
                        />
                    </div>
                </div>
                <LinerBtn content="Truy cập" onClick={handalLogin} />
            </div>
        </div>
    );
}
