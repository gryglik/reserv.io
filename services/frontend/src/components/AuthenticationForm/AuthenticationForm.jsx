import classes from "./AuthenticationForm.module.css"
import { Segmented } from "antd";

import { useActionData, useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { Link, Form } from "react-router-dom";
import ResultScreen from "../ResultScreen/ResultScreen";
import { useState, } from "react";

export default function AuthenticationForm() {
    const [searchParams] = useSearchParams();
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate();

    // Get returnTo URL from location state, fallback to search params, then fallback to home page
    const returnTo = searchParams.get('returnTo') || '/';

    const actionData = useActionData();

    let contentToRender;
    if (!actionData) {
        contentToRender = <MyForm onBackClick={() => navigate(returnTo)} isLogin={isLogin} setIsLogin={setIsLogin} />;
    } else {
        contentToRender = <ResultScreen message={actionData.message} isSuccessful={actionData.ok} />;
        setTimeout(() => {
            if (actionData.ok) {
                if (actionData.mode === 'login') { // previous submission was a successful login 
                    navigate(returnTo);
                }
                else { // previous submission was a successful signup
                    setIsLogin(true)
                }
            }
            else {
                // zrobić zeby nie wpadl w poprzedniego ifa
            }
        }, 2000); // Redirect after 2 seconds
    }

    return (
        <div className={classes.authenticationForm}>
            {contentToRender}
        </div>
    );
}

function MyForm({ onBackClick, isLogin, setIsLogin }) {
    const { t } = useTranslation("authenticationPage");

    return <>
        <div>
            <Link onClick={onBackClick}>{"← " + t("backHomeButton")}</Link>
        </div>
        <h1>{t("welcomeBackMessage")}</h1>
        <p>{t("promptText")}</p>
        <hr />

        <Segmented
            options={[{ label: t("login"), value: "login" }, { label: t("signup"), value: "signup" }]}
            onChange={(value) => { setIsLogin(value === "login"); }}
        />

        <Form method="POST">
            <input type="hidden" name="mode" value={isLogin ? "login" : "signup"} />
            {!isLogin && <div>
                <div className={classes.inputWithLabel}>
                    <label>{t("firstName")}</label>
                    <input required name="firstName" placeholder={t("exampleFirstName")} />
                </div >
                <div className={classes.inputWithLabel}>
                    <label>{t("lastName")}</label>
                    <input required name="lastName" placeholder={t("exampleLastName")} />
                </div >
            </div >}

            <div className={classes.inputWithLabel}>
                <label>{t("email")}</label>
                <input required name="email" placeholder={t("exampleEmail")} />
            </div>

            <div className={classes.inputWithLabel}>
                <label>{t("password")}</label>
                <input required name="password" placeholder={t("examplePassword")} type="password" />
            </div>

            {!isLogin && <div className={classes.inputWithLabel}>
                <label >{t("passwordConfirm")}</label>
                <input required name="confirmPassword" placeholder={t("examplePassword")} type="password" />
            </div >}

            <div className={classes.inputWithLabel}>
                <button className={"primary"}>{isLogin ? t("logIn") : t("signUp")}</button>
            </div>

        </Form >

        <div >
            <pre>{isLogin ? t("doNotHaveAccount") : t("doHaveAccount")}</pre>
            <Link to={`?mode=${isLogin ? 'signup' : 'login'}`}>
                {!isLogin ? t("logIn") : t("signUp")}
            </Link>
        </div>
    </>
}
