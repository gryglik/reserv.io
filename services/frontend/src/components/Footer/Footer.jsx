import classes from "./Footer.module.css";

import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function Footer() {
    const { t } = useTranslation("components");
    return (
        <>
            <hr />
            <div className={classes.containerWithSections}>
                <div className={classes.containerWithLinks}>
                    <h1>{t("footer.forCustomers")}</h1>
                    <Link>{t("footer.customerService")}</Link>
                    <Link>{t("footer.downloadApp")}</Link>
                    <Link>{t("footer.referralProgram")}</Link>
                </div>
                <div className={classes.containerWithLinks}>
                    <h1>{t("footer.forBusinesses")}</h1>
                    <Link to="/biz">{t("footer.joinUs")}</Link>
                    <Link>{t("footer.successStories")}</Link>
                    <Link>{t("footer.seeHowEasyItIs")}</Link>
                </div>
                <div className={classes.containerWithLinks}>
                    <h1>{t("footer.company")}</h1>
                    <Link>{t("footer.aboutUs")}</Link>
                    <Link>{t("footer.career")}</Link>
                    <Link>{t("footer.contactUs")}</Link>
                </div>
                <div className={classes.containerWithLinks}>
                    <h1>{t("footer.legal")}</h1>
                    <Link>{t("footer.termsOfService")}</Link>
                    <Link>{t("footer.privacyPolicy")}</Link>
                    <Link>{t("footer.cookiesPolicy")}</Link>
                </div>
            </div>
            <hr />
            <div className={classes.containerWithCopyright}>
                <span>{"© 2025 " + t("footer.allRightsReserved")}</span>
            </div>
        </>
    );
}