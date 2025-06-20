import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import { useTranslation } from "react-i18next";
import NavigationLink from "../NavigationLink/NavigationLink";
import { logout } from "../../util/auth";

import classes from "../Navigation/Navigation.module.css";

function Logo() {
    return <h2 className={classes.logo}>reserv.io-specialist</h2>;
}

export function LogoutButton({children}) {
    return (
        <button
            className={classes.logoutButton}
            onClick={async () => {
                await logout();
                window.location.reload();
            }}
        >{children}</button>
    );
}

export default function SpecialistNavigation() {
    const { t } = useTranslation("components");

    return (
        <div className={classes.navigation}>
            <Logo />
            <div className={classes.divOfLinks}>
                {/* <LanguageSwitcher /> */}
                <NavigationLink path="/specialist/appointments">
                    {t("navigation.appointments")}
                </NavigationLink>
                <LogoutButton>{t("navigation.logOut")}</LogoutButton>
            </div>
        </div>

    );
}
