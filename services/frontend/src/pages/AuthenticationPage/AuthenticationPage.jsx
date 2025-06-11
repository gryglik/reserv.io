import classes from "./AuthenticationPage.module.css";

import AuthenticationForm from "../../components/AuthenticationForm/AuthenticationForm";

import { redirect } from "react-router-dom";
import { StatusCodes } from "http-status-codes"
import { sendLogInCustomerRequest, sendLogInBusinessRequest, sendSignUpCustomerRequest, sendSignUpBusinessRequest } from "../../util/ApiCalls"

export default function AuthenticationPage() {
    return (
        <div className={classes.authPage}>
            <AuthenticationForm />
        </div>
    );
}

export async function customerAction({ request }) {
    return action(request, processSendingCustomerLogInRequest, processSendingCustomerSignUpRequest);
}

export async function businessAction({ request }) {
    return action(request, processSendingBusinessLogInRequest, processSendingBusinessSignUpRequest);
}

export async function action(request, processSendingLogIn, processSendingSignUp) {
    const authData = await request.formData();
    const mode = authData.get('mode');

    let response;
    if (mode === 'login') {
        response = await processSendingLogIn(authData);

        if (response.status === StatusCodes.UNAUTHORIZED) {
            return { status: StatusCodes.UNAUTHORIZED, ok: false, message: "Invalid email or password", mode: mode };
        }
        else if (response.ok) {
            return { status: StatusCodes.OK, ok: true, message: "User logged in", mode: mode };
        }

        return { status: StatusCodes.INTERNAL_SERVER_ERROR, ok: false, message: "An error occurred during login", mode: mode };

    } else if (mode === 'signup') {
        response = await processSendingSignUpRequest(authData);
        processSendingSignUp
        if (response.status === StatusCodes.CONFLICT) {
            return { status: StatusCodes.CONFLICT, ok: false, message: "User with this email already exists", mode: mode };
        }
        else if (response.status === StatusCodes.BAD_REQUEST) {
            return { status: StatusCodes.BAD_REQUEST, ok: false, message: "Invalid data provided", mode: mode };
        }
        else if (response.ok) {
            return { status: StatusCodes.OK, ok: true, message: "User created", mode: mode };
        }
        return { status: StatusCodes.INTERNAL_SERVER_ERROR, ok: false, message: "An error occurred during signup", mode: mode };

    } else {
        throw JSON.stringify({ message: "unsupported mode" }, { status: StatusCodes.NOT_FOUND })
    }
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

async function processSendingCustomerLogInRequest(authData) {
    // @TODO add verification 
    const logInData = {
        email: authData.get('email'),
        password: authData.get('password')
    }

    return sendLogInCustomerRequest(logInData);
}

async function processSendingCustomerSignUpRequest(authData) {
    // @TODO add verification 
    const signUpData = {
        name: authData.get('firstName'),
        surname: authData.get('lastName'),
        phone: authData.get('email'), // authData.get('phoneNumber'), // uncomment when phone number is added to form
        email: authData.get('email'),
        password: authData.get('password')
    }

    return sendSignUpCustomerRequest(signUpData);
}

async function processSendingBusinessLogInRequest(authData) {
    // @TODO add verification 
    const logInData = {
        email: authData.get('email'),
        password: authData.get('password')
    }

    return sendLogInBusinessRequest(logInData);
}

async function processSendingBusinessSignUpRequest(authData) {
    // @TODO add verification 
    const signUpData = {
        name: authData.get('firstName'),
        surname: authData.get('lastName'),
        phone: authData.get('email'), // authData.get('phoneNumber'), // uncomment when phone number is added to form
        email: authData.get('email'),
        password: authData.get('password')
    }

    return sendSignUpBusinessRequest(signUpData);
}