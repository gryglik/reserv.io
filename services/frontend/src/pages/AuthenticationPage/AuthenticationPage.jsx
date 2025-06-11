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
    const mode = extractMode(request) || 'login';

    let response;
    if (mode === 'login') {
        return handleLogIn(authData);

    } else if (mode === 'signup') {
        return handleSignUp(authData);

    } else {
        throw JSON.stringify({ message: "unsupported mode" }, { status: StatusCodes.NOT_FOUND })
    }
}

async function handleLogIn(authData) {
    response = await processSendingLogIn(authData);

    if (response.status === StatusCodes.UNAUTHORIZED) {
        return { status: StatusCodes.UNAUTHORIZED, ok: false, message: "Invalid email or password", mode: mode };
    }
    else if (response.ok) {
        return { status: StatusCodes.OK, ok: true, message: "User logged in", mode: mode };
    }

    return { status: StatusCodes.INTERNAL_SERVER_ERROR, ok: false, message: "An error occurred during login", mode: mode };
}

async function handleSignUp(authData) {
    response = await processSendingSignUp(authData);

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
}

function extractMode(request) {
    const searchParams = new URL(request.url).searchParams;
    return searchParams.get('mode');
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