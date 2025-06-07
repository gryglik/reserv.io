
import Navigation from "../components/Navigation/Navigation";
import Footer from "../components/Footer/Footer";

import { Outlet } from "react-router-dom";
import { useEffect, useContext } from "react";
import { sendLoginStatusRequest } from "../util/ApiCalls";
import { StatusCodes } from "http-status-codes";
import { LoginContext } from "../../store/LoginContextProvider";

export default function RootLayout() {

    const { setIsLoggedIn, setUserName, setUserSurname } = useContext(LoginContext);
    
    useEffect(() => {
        // Using an async function inside useEffect
        const checkLoginStatus = async () => {
            const response = await sendLoginStatusRequest();
            if (response.status !== StatusCodes.OK) {
                console.error("Failed to check login status:", response);
                return;
            }
            else {
                const data = await response.json();
                setIsLoggedIn(true);
                setUserName(data.name);
                setUserSurname(data.surname);
            }
        };
        
        checkLoginStatus();
    }, [setIsLoggedIn, setUserName, setUserSurname]);

    return (
        <>
            <Navigation />
            <Outlet />
            <Footer />
        </>
    );
}