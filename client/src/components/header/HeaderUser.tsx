import Catchphrase from "./../logo/Catchphrase";
import Avt from "../../assets/download (15).jpg";
export default function HeaderUser() {
    return (
        <div className="bgimg max-h-[10vh] flex items-center justify-between">
            <Catchphrase />
            <div className="flex items-center gap-4 px-5">
                <div className="font-sriracha text-white flex flex-col items-end">
                    <div>Phạm Nhật Tân</div>
                    <div>B24DTCN443</div>
                </div>
                <div className="w-16 h-16 border-2 border-white rounded-[50%] flex justify-center items-center">
                    <img src={Avt} alt="" className="rounded-[50%] h-15 w-15" />
                </div>
            </div>
        </div>
    );
}
