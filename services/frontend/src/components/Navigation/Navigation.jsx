import { NavLink } from "react-router-dom";
import NavigationLink from "../NavigationLink/NavigationLink";
import { useTranslation } from "react-i18next";

import classes from "./Navigation.module.css"
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";

import { useContext } from "react";
import { LoginContext } from "../../../store/LoginContextProvider";

export function LogInButton({ children }) {
    return (<NavLink to="/auth?mode=login" >{children}</NavLink>);
}

export function SignUpButton({ children }) {
    return (<NavLink to="/auth?mode=signup">{children}</NavLink>);
}

function Logo() {
    return <h2 className={classes.logo}>reserv.io</h2>
}

export default function Navigation() {
    const { t } = useTranslation("components");
    const { isLoggedIn } = useContext(LoginContext);

    return (<div className={classes.navigation}>
        <Logo />
        <div className={classes.divOfLinks}>
            {/* <LanguageSwitcher /> */}
            <NavigationLink path="/" end>{t("navigation.home")}</NavigationLink>
            <NavigationLink path="/search">{t("navigation.search")}</NavigationLink>
            {isLoggedIn && <NavigationLink path="/dashboard">{t("navigation.dashboard")}</NavigationLink>}
            {!isLoggedIn && (
                <>
                    <NavLink to="/auth?mode=signup">
                        <button>{t("navigation.signUp")}</button>
                    </NavLink>
                    <NavLink to="/auth?mode=login">
                        <button className="primary">{t("navigation.logIn")}</button>
                    </NavLink>
                </>
            )}
        </div>
    </div>);

}