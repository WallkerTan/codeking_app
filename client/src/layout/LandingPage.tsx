import "./LandingPage.css";
import Header from "./../components/header/Header";
import Footer from "./../components/Footer/Footer";
import { Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import LoginForm from "./../components/Form/LoginForm";
import { useAppSelector } from "../hook/useCustomRedux";
export default function LandingPage() {
    const navigate = useNavigate();
    useEffect(() => {
        navigate("/landing");
    },[]);
    const formSlice = useAppSelector((state) => state.showLGSL);
    return (
        <>
            <div className="flex flex-wrap content-start w-[100vw] h-[100vh] relative overflow-x-hidden">
                <Header />
                <Outlet />
                <Footer />
            </div>
            {formSlice.show && <LoginForm />}
        </>
    );
}
