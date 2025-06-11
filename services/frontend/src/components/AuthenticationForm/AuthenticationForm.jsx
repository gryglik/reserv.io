import classes from "./AuthenticationForm.module.css"

import { useActionData, useNavigate, } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { Link, Form } from "react-router-dom";
import ResultScreen from "../ResultScreen/ResultScreen";

export default function AuthenticationForm() {
    const [searchParams] = useSearchParams();

    const navigate = useNavigate();

    const isLogin = searchParams.get('mode') === 'login' || searchParams.get('mode') === null;
    const returnTo = searchParams.get('returnTo') || '/';

    const actionData = useActionData();

    let contentToRender;
    if (!actionData) {
        contentToRender = <MyForm onBackClick={() => navigate("/")} isLogin={isLogin} switchToMode={switchToMode} />;
    } else {
        contentToRender = <ResultScreen message={actionData.message} isSuccessful={actionData.ok} />;
        setTimeout(handleNavigationAfterDisplayingResult, 2000); // Redirect after 2 seconds
    }

    function switchToMode(mode) {
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set('mode', mode);
        newSearchParams.set('returnTo', returnTo);
        navigate(`?${newSearchParams.toString()}`);
    }

    function handleNavigationAfterDisplayingResult() {
        if (actionData.ok) {
            if (actionData.mode === 'login') { // previous submission was a successful login 
                navigate(returnTo);
            }
            else { // previous submission was a successful signup
                switchToMode('login');
            }
        }
        else { // previous submission was not successful - keep the same mode
            switchToMode(actionData.mode);
        }
    }

    return (
        <div className={classes.authenticationForm}>
            {contentToRender}
        </div>
    );
}

function MyForm({ onBackClick, isLogin, switchToMode }) {
    const { t } = useTranslation("authenticationPage");

    return <>
        <div>
            <Link onClick={onBackClick}>{"← " + t("backHomeButton")}</Link>
        </div>
        <h1>{t("welcomeBackMessage")}</h1>
        <p>{t("promptText")}</p>
        <hr />
        <Form method="POST">
            {!isLogin && <div className={classes.alignInOneRowContainer}>
                <div className={classes.inputWithLabel}>
                    <label>{t("firstName")}</label>
                    <input required name="firstName" placeholder={t("exampleFirstName")} minLength={2} maxLength={50} />
                </div >
                <div className={classes.inputWithLabel}>
                    <label>{t("lastName")}</label>
                    <input required name="lastName" placeholder={t("exampleLastName")} minLength={2} maxLength={50} />
                </div >
            </div >}

            <div className={classes.inputWithLabel}>
                <label>{t("email")}</label>
                <input
                    required
                    name="email"
                    placeholder={t("exampleEmail")}
                    minLength={5}
                    maxLength={100}
                    pattern="[a-z0-9._%+-]+@[a-z0-9.-]+.[a-z]{2,}$"
                />
            </div>
            {!isLogin && <div className={classes.inputWithLabel}>
                <label>{t("phoneNumber")}</label>
                <input
                    required
                    type="tel"
                    name="phoneNumber"
                    pattern="[+]?[0-9]{9,15}"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength="15"
                    minLength="9"
                    placeholder="+48 123 456 789"
                    title={t("phoneNumber")}
                />
            </div>}
            <div className={classes.inputWithLabel}>
                <label>{t("password")}</label>
                <input required name="password" placeholder={t("examplePassword")} type="password" minLength={8} maxLength={100} />
            </div>

            {!isLogin && <div className={classes.inputWithLabel}>
                <label >{t("passwordConfirm")}</label>
                <input required name="confirmPassword" placeholder={t("examplePassword")} type="password" minLength={8} maxLength={100} />
            </div >}

            <div className={classes.inputWithLabel}>
                <button className={"primary"}>{isLogin ? t("logIn") : t("signUp")}</button>
            </div>

        </Form >

        <div className={classes.alignInOneRowContainer}>
            <pre>{isLogin ? t("doNotHaveAccount") : t("doHaveAccount")}</pre>
            <Link onClick={() => switchToMode(isLogin ? "signup" : "login")} className={classes.switchModeLink}>
                {!isLogin ? t("logIn") : t("signUp")}
            </Link>
        </div>
    </>
}
