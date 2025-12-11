import React from "react";
import HeaderUser from "./../components/header/HeaderUser";
import UPhome from "./../page/Userpage.tsx/UPhome";

export default function UserPage() {
    return (
        <>
            <div className="flex flex-col content-start w-[100vw] h-[100vh] relative overflow-x-hidden">
                <HeaderUser />
                <UPhome />
            </div>
        </>
    );
}
