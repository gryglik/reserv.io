import { Outlet } from "react-router-dom";
import SpecialistNavigation from "../components/SpecialistNavigation/SpecialistNavigation";
import Footer from "../components/Footer/Footer";

export default function RootLayout() {
    return (
        <>
            <SpecialistNavigation />
            <Outlet />
            <Footer />
        </>
    );
}