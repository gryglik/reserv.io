import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import { useTranslation } from "react-i18next";
import NavigationLink from "../NavigationLink/NavigationLink";
import { LogInButton, SignUpButton } from "../Navigation/Navigation";

import classes from "../Navigation/Navigation.module.css";

function Logo() {
    return <h2 className={classes.logo}>reserv.io-biz</h2>;
}

export default function BizNavigation() {
    const { t } = useTranslation("components");

    return (
        <div className={classes.navigation}>
            <Logo />
            <div className={classes.divOfLinks}>
                <LanguageSwitcher />
                <NavigationLink path="/biz" end>
                    {t("navigation.home")}
                </NavigationLink>
                <NavigationLink path="/biz/mybusinesses">
                    {t("navigation.mybusinesses")}
                </NavigationLink>
                <NavigationLink path="/biz/timetable">
                    {t("navigation.timetable")}
                </NavigationLink>
                <SignUpButton>
                    <button>{t("navigation.signUp")}</button>
                </SignUpButton>
                <LogInButton>
                    <button className="primary">{t("navigation.logIn")}</button>
                </LogInButton>
            </div>
        </div>
    );
}
