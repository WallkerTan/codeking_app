import { createBrowserRouter } from "react-router-dom";
import Notfound from "./../notFound/Notfound";
import LandingPage from "./../layout/LandingPage";
import LDhome from "./../page/Landingpage/LDhome";
import UserPage from "../layout/UserPage";

const app_router = createBrowserRouter([
    {
        path: "/",
        element: <LandingPage />,
        children: [
            {
                path: "landing",
                element: <LDhome />,
            },
        ],
    },
    {
        path: "/Home",
        element: <UserPage />,
    },
    {
        path: "*",
        element: <Notfound />,
    },
]);

export default app_router;
