import React from "react";
import "./Footer.css";
import { ArrowRight, Copyright } from "lucide-react";
import LogoPtit from "../../assets/Screenshot_2025-12-03_143638-removebg-preview.png";
import Social from "./../Contact/Social";
export default function Footer() {
    return (
        <div className="bgfooter">
            <div className="w-full p-5 px-20">
                <div className="flex w-full justify-between border-b border-white py-5">
                    <div className="flex items-center gap-5">
                        <img src={LogoPtit} alt="" width={70} />
                        <div className="text-white text-2xl">
                            <div>HỌC VIỆN CÔNG NGHỆ BƯU CHÍNH VIỄN THÔNG</div>
                            <div>
                                Posts and Telecommunications Institute of
                                Technology
                            </div>
                        </div>
                    </div>
                    <Social />
                </div>
                <div className="w-full flex flex-wrap gap-10 p-5 pl-10">
                    <div className=" max-w-[400px]">
                        <div className="text-white/70 text-[20px]">
                            Trụ sở chính
                        </div>
                        <div className="text-white">
                            Số 122 Hoàng Quốc Việt, phường Nghĩa Đô, thành phố
                            Hà Nội.
                        </div>
                    </div>
                    <div className=" max-w-[400px]">
                        <div className="text-white/70 text-[20px]">
                            Cơ sở tại TP. HCM
                        </div>
                        <div className="text-white">
                            Số 11 Nguyễn Đình Chiểu, phường Sài Gòn, thành phố
                            Hồ Chí Minh
                        </div>
                    </div>
                    <div className=" max-w-[400px]">
                        <div className="text-white/70 text-[20px]">Email</div>
                        <div className="text-white">
                            Tanpham220106z@gmail.com
                        </div>
                    </div>
                    <div className=" max-w-[400px]">
                        <div className="text-white/70 text-[20px]">
                            Tuyển sinh
                        </div>
                        <div className="text-white flex items-center">
                            <div>-Tuyển sinh đợt 1: 15-1</div>
                            <ArrowRight size={20} />
                            <div>30-1</div>
                        </div>
                        <div className="text-white flex items-center">
                            <div>-Tuyển sinh đợt 2: 15-1</div>
                            <ArrowRight size={20} />
                            <div>30-1</div>
                        </div>
                    </div>
                    <div className=" max-w-[400px] pl-45">
                        <div className="text-white/70 text-[20px]">Liên hệ</div>
                        <div className="text-white">0966247783</div>
                        <div className="text-white">CodekingCTSV@gmail.com</div>
                    </div>
                </div>
            </div>
            <div className="bg-gray-50/20 w-full flex justify-center text-white items-center gap-2">
                <Copyright size={20}/>
                <div>Copyright 2025 Codeking CLB . ALL rights reserved</div>
            </div>
        </div>
    );
}
