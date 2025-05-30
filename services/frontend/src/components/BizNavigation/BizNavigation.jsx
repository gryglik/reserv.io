import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import { useTranslation } from "react-i18next";
import NavigationLink from "../NavigationLink/NavigationLink";

import { LogInButton } from "../Navigation/Navigation";
import { SignUpButton } from "../Navigation/Navigation";
import classes from "../Navigation/Navigation.module.css";

function Logo() {
    return <h6>reserv.io-biz</h6>
}

export default function BizNavigation() {
    const { t } = useTranslation("components");

    return (<div className={classes.navigation}>
        <Logo />
        <div className={classes.divOfLinks}>
            <LanguageSwitcher />
            <NavigationLink path="/biz" end>{t("navigation.home")}</NavigationLink>
            <NavigationLink path="/biz/mybusinesses" end>{t("navigation.mybusinesses")}</NavigationLink>
            <NavigationLink path="/biz/timetable" end>{t("navigation.timetable")}</NavigationLink>
            <LogInButton >{t("navigation.logIn")}</LogInButton>
            <SignUpButton >{t("navigation.signUp")}</SignUpButton>
        </div>
    </div >);

}