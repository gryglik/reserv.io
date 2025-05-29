import { Outlet } from "react-router-dom";
import BizNavigation from "../components/BizNavigation/BizNavigation";
import Footer from "../components/Footer/Footer";

export default function RootLayout() {
    return (
        <>
            <BizNavigation />
            <Outlet />
            <Footer />
        </>
    );
}