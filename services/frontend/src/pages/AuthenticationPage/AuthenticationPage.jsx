import classes from "./AuthenticationPage.module.css";

import AuthenticationForm from "../../components/AuthenticationForm/AuthenticationForm";

import { redirect } from "react-router-dom";
import { StatusCodes } from "http-status-codes"
import { sendLogInRequest, sendSignUpRequest } from "../../util/ApiCalls"

export default function AuthenticationPage() {
    return (
        <div className={classes.authPage}>
            <AuthenticationForm />
        </div>
    );
}

export async function action({ request }) {
    const mode = extractMode(request);
    const authData = await request.formData();

    let response;
    if (mode === 'login') {
        response = await handleLogIn(authData);
    } else if (mode === 'signup') {
        response = await handleSignUp(authData);
    } else {
        throw JSON.stringify({ message: "unsupported mode" }, { status: StatusCodes.NOT_FOUND })
    }

    if (response.status === StatusCodes.UNPROCESSABLE_ENTITY) // configure according to codes returned by backend
    {
        return response // this will be accessible in pages, that use this action
    }

    if (!response.ok) { // in other cases, error page will be displayed
        throw JSON.stringify({ message: "Authentication failed" }, { status: StatusCodes.INTERNAL_SERVER_ERROR })
    }

    processResponse(response)

    return redirect('/');
}

function extractMode(request) {
    const searchParams = new URL(request.url).searchParams;
    return searchParams.get('mode');
}

async function processResponse(response) {
    const responseData = await response.json();
    const token = responseData.token; // configure according to backend configuration

    localStorage.setItem("token", token);
    const expiration = new Date();
    expiration.setHours(expiration.getHours() + 1) // configure according to backend config
    localStorage.setItem("tokenExpiration", expiration.toISOString());
}

async function handleLogIn(authData) {
    // add verification 
    const logInData = {
        email: authData.get('email'),
        password: authData.get('password')
    }

    return sendLogInRequest(logInData);
}

async function handleSignUp(authData) {
    // add verification 
    const signUpData = {
        name: authData.get('firstName'),
        surname: authData.get('lastName'),
        phone: 123456789, // authData.get('phoneNumber'), // uncomment when phone number is added to form
        email: authData.get('email'),
        password: authData.get('password')
    }

    return await sendSignUpRequest(signUpData);
}