import classes from './LogOutPage.module.css';

import { useNavigate, useSearchParams } from "react-router-dom";
import { logout } from "../../util/auth.js";
import { useEffect, useState, useContext } from "react";
import { LoginContext } from "../../../store/LoginContextProvider";
import ResultScreen from "../../components/ResultScreen/ResultScreen.jsx";

export default function LogOutPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [didLogoutFinish, setDidLogoutFinish] = useState(false);
    const { setIsLoggedIn, setUserName, setUserSurname } = useContext(LoginContext);

    const returnTo = searchParams.get('returnTo') || '/';

    useEffect(() => {
        const performLogout = async () => {
            await logout();
            setIsLoggedIn(false);
            setUserName('');
            setUserSurname('');
            setDidLogoutFinish(true);

            setTimeout(() => {
                navigate(returnTo);
            }, 2000); // Redirect after 2 seconds
        };

        performLogout();
    }, [navigate, setIsLoggedIn, setUserName, setUserSurname]);



    return (
        <div className={classes.logOutPage}>
            {!didLogoutFinish && <LogOutProgress />}
            {didLogoutFinish && <LogOutFinished />}
        </div>
    )

}

function LogOutProgress() {
    return <h1>Logging out...</h1>
}

function LogOutFinished() {
    return <ResultScreen
        message="You have been logged out successfully."
        isSuccessful={true}
    />;
}
