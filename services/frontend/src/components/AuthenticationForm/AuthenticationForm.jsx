import classes from "./AuthenticationForm.module.css"

import { useActionData } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { Link, Form } from "react-router-dom";
import ResultScreen from "../ResultScreen/ResultScreen";

export default function AuthenticationForm() {
    const [searchParams] = useSearchParams();
    const isLogin = searchParams.get('mode') === 'login';

    const actionData = useActionData();

    let contentToRender;
    if (!actionData) {
        contentToRender = <MyForm isLogin={isLogin} />;
    } else {
        contentToRender = <ResultScreen message={actionData.message} isSuccessful={actionData.ok} />;
        setTimeout(() => {
            if (actionData.ok) {
                window.location.href = '/'; // Redirect to home page after successful login/signup
            }
            else {
                
                window.location.href = `?mode=${isLogin ? 'login' : 'signup'}`; // Redirect back to the form with the same mode
            }
        }
            , 2000); // Redirect after 2 seconds
    }

    return (
        <div className={classes.authenticationForm}>
            {contentToRender}
        </div>
    );
}

function MyForm({ isLogin }) {
    const { t } = useTranslation("authenticationPage");

    return <>
        <div>
            <Link to="/">{"← " + t("backHomeButton")}</Link>
        </div>
        <h1>{t("welcomeBackMessage")}</h1>
        <p>{t("promptText")}</p>
        <hr />

        <Form method="POST">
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
