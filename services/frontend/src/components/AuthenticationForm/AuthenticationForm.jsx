import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { Link, Form } from "react-router-dom";

export default function AuthenticationForm() {
    const { t } = useTranslation("authenticationPage");
    const [searchParams] = useSearchParams();
    const isLogin = searchParams.get('mode') === 'login';

    return (<div>
        <Link to="/">{t("backHomeButton")}</Link>
        <h1>{t("welcomeBackMessage")}</h1>
        <Form method="POST">
            {!isLogin && <div>
                <div>
                    <label>{t("firstName")}</label>
                    <input name="firstName" />
                </div >
                <div>
                    <label>{t("lastName")}</label>
                    <input name="lastName" />
                </div >
            </div >}
            <div>
                <label>{t("email")}</label>
                <input name="email" />
            </div>
            <div>
                <label>{t("password")}</label>
                <input name="password" />
            </div>
            {!isLogin && <div>
                <label>{t("passwordConfirm")}</label>
                <input name="confirmPassword" />
            </div >}
            <button>{isLogin ? t("logIn") : t("signUp")}</button>
        </Form >
        <div>
            <pre>{isLogin ? t("doNotHaveAccount") : t("doHaveAccount")}</pre>
            <Link to={`?mode=${isLogin ? 'signup' : 'login'}`}>
                {!isLogin ? t("logIn") : t("signUp")}
            </Link>
        </div>

    </div >);
}
