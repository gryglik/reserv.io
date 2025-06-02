import { NavLink } from "react-router-dom";
import NavigationLink from "../NavigationLink/NavigationLink";
import { useTranslation } from "react-i18next";

import classes from "./Navigation.module.css"
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";


export function LogInButton({ children }) {
    return (<NavLink className={classes.logInButton} to="/auth?mode=login" >{children}</NavLink>);
}

export function SignUpButton({ children }) {
    return (<NavLink className={classes.signUpButton} to="/auth?mode=signup">{children}</NavLink>);
}

function Logo() {
    return <h6>reserv.io</h6>
}

export default function Navigation() {
    const { t } = useTranslation("components");


    return (<div className={classes.navigation}>
        <Logo />
        <div className={classes.divOfLinks}>
            <LanguageSwitcher />
            <NavigationLink path="/" end>{t("navigation.home")}</NavigationLink>
            <NavigationLink path="/search">{t("navigation.search")}</NavigationLink>
            <NavigationLink path="/dashboard">{t("navigation.dashboard")}</NavigationLink>
            <LogInButton >{t("navigation.logIn")}</LogInButton>
            <SignUpButton >{t("navigation.signUp")}</SignUpButton>
        </div>
    </div >);

}