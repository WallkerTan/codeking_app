import React from "react";
import { X, Clock, ArrowRight, Microscope } from "lucide-react";
import "./LDhome.css";
import news from "../../assets/download (13).jpg";
import ck1 from "../../assets/codekinglogo1-removebg-preview.png";
import ptit from "../../assets/PTIT-1170x1264-removebg-preview.png";
import XemThem from "./../../components/button/XemThem";
import Card from "./../../components/rotate/Rotate";
export default function LDhome() {
    const images = [news, news, news, news, news, news];
    return (
        <>
            <div className="grow w-full flex flex-col items-center relative">
                <div className="bgimg1 w-full py-30 flex flex-col items-center">
                    <div className="flex items-center">
                        <img src={ck1} alt="" width={200} />
                        <X size={100} className="text-white" />
                        <img src={ptit} alt="" width={100} className="ml-7" />
                    </div>
                    <div className="text-white text-8xl">CodeKing Club</div>
                    <div className="text-white text-4xl py-4">
                        Nơi thỏa sức sáng tạo phát triển kĩ thuật , công nghệ
                    </div>
                </div>
                <div className="w-full flex flex-col items-center p-4">
                    <div className="w-[100px] h-[5px] bg-[#f01eff] m-2"></div>
                    <div className="font-sriracha1 text-2xl text-red-500">
                        Tin tức sự kiện
                    </div>
                    <div className="w-[100px] h-[5px] bg-[#f01eff] m-2"></div>
                    <div className="w-full py-5 flex justify-between">
                        <div className="p-2">
                            <img src={news} alt="" width={450} />
                            <div className="flex items-center gap-2">
                                <Clock size={15} />
                                <div>20-12-2022</div>
                            </div>
                            <div className="text-2xl">
                                lãnh đạo học viện khen thưởng.
                            </div>
                        </div>
                    </div>
                    <XemThem />
                </div>
                <div className="kknb font-sriracha1 w-full p-10">
                    <div className="w-[100px] h-[2px] bg-red-500"></div>
                    <div>Khoảng khắc nổi bật</div>
                    <div className="text-2xl">Hình ảnh CLB</div>
                    <div className="flex justify-center">
                        <Card img={images} />
                    </div>
                </div>
                <div className="font-sriracha1 w-full p-10 flex flex-col justify-center items-center">
                    <div className="w-[100px] h-[5px] bg-[#f01eff] m-2"></div>
                    <div className="font-sriracha1 text-2xl text-red-500">
                        Góc sinh viên
                    </div>
                    <div className="w-[100px] h-[5px] bg-[#f01eff] m-2"></div>
                    <div className="w-full py-5 flex justify-between">
                        <div className="p-2">
                            <img src={news} alt="" width={450} />
                            <div>2025</div>
                            <div className="text-2xl text-black">
                                lãnh đạo học viện khen thưởng.
                            </div>
                            <div className="flex cursor-pointer">
                                <div>Xem chi tiết</div>
                                <ArrowRight />
                            </div>
                        </div>
                    </div>
                    <XemThem />
                </div>
                <div className="bgimg w-full text-white flex flex-wrap gap-10 pl-30 py-10">
                    <div className="cssbt w-[400px]  p-5">
                        <div className="text-6xl">+50</div>
                        <div>Thành viên, ban quản trị</div>
                        <div className="z w-full h-[3px] relative top-10"></div>
                    </div>
                    <div className="cssbt w-[400px] p-5">
                        <div className="text-6xl">+15</div>
                        <div>Dự án thực tế từ web, mobile đến AI/IoT</div>
                        <div className="z w-full h-[3px] relative top-10"></div>
                    </div>
                    <div className="cssbt w-[400px]  p-5">
                        <div className="text-6xl">+15</div>
                        <div>
                            Workshop, sharing, training về lập trình và công
                            nghệ
                        </div>
                        <div className="z w-full h-[3px] relative top-10"></div>
                    </div>
                    <div className="cssbt w-[400px]  p-5">
                        <div className="text-6xl">+15</div>
                        <div>Đối tác công nghệ, mentor từ doanh nghiệp</div>
                        <div className="z w-full h-[3px] relative top-10"></div>
                    </div>
                    <div className="cssbt w-[400px]  p-5">
                        <div className="text-6xl">+15</div>
                        <div>
                            Giải đạt được tại các cuộc thi lập trình trong và
                            ngoài trường
                        </div>
                        <div className="z w-full h-[3px] relative top-10"></div>
                    </div>
                    <div className="cssbt w-[400px]  p-5">
                        <div className="text-6xl">+15</div>
                        <div>
                            Giải đạt được tại các cuộc thi lập trình trong và
                            ngoài trường
                        </div>
                        <div className="z w-full h-[3px] relative top-10"></div>
                    </div>
                </div>
                <div className="flex flex-col justify-center items-center">
                    <div className="w-[100px] h-[5px] bg-[#f01eff] m-2"></div>
                    <div className="font-sriracha1 text-2xl text-red-500">
                        Nghiên cứu
                    </div>
                    <div className="w-[100px] h-[5px] bg-[#f01eff] m-2"></div>
                    <div className="flex p-10 justify-center gap-20">
                        <div className="flex gap-2  items-center justify-center w-60 h-60 rounded-2xl bg-gray-300/30">
                            <Microscope size={100} />
                            <div className="">
                                <div className="text-4xl">+1</div>
                                <div className="text-2xl">Team nhiên cứu</div>
                            </div>
                        </div>
                        <div className="flex gap-2  items-center justify-center w-60 h-60 rounded-2xl bg-gray-300/30">
                            <Microscope size={100} />
                            <div className="">
                                <div className="text-4xl">+1</div>
                                <div className="text-2xl">Team nhiên cứu</div>
                            </div>
                        </div>
                        <div className="flex gap-2  items-center justify-center w-60 h-60 rounded-2xl bg-gray-300/30">
                            <Microscope size={100} />
                            <div className="">
                                <div className="text-4xl">+1</div>
                                <div className="text-2xl">Team nhiên cứu</div>
                            </div>
                        </div>
                    </div>
                    <XemThem />
                </div>
            </div>
        </>
    );
}
