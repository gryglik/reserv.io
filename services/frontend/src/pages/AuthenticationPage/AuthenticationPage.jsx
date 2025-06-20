import classes from "./AuthenticationPage.module.css";

import AuthenticationForm from "../../components/AuthenticationForm/AuthenticationForm";

import { redirect } from "react-router-dom";
import { StatusCodes } from "http-status-codes"
import { sendLogInCustomerRequest, sendLogInBusinessRequest, sendSignUpCustomerRequest, sendSignUpBusinessRequest, sendLogInSpecialistRequest, sendSignUpSpecialistRequest } from "../../util/ApiCalls"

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

export async function specialistAction({request}) {
    return action(request, processSendingSpecialistLogInRequest, processSendingSpecialistSignUpRequest);
}

export async function action(request, processSendingLogIn, processSendingSignUp) {
    const authData = await request.formData();
    const mode = extractMode(request) || 'login';

    let response;
    if (mode === 'login') {
        return handleLogIn(authData, mode, processSendingLogIn);

    } else if (mode === 'signup') {
        return handleSignUp(authData, mode, processSendingSignUp);

    } else {
        throw JSON.stringify({ message: "unsupported mode" }, { status: StatusCodes.NOT_FOUND })
    }
}

async function handleLogIn(authData, mode, processSendingLogIn) {
    let response;
    try {
        response = await processSendingLogIn(authData);

    } catch (error) {
        return { status: StatusCodes.BAD_REQUEST, ok: false, message: error.message, mode: mode };
    }

    if (response.status === StatusCodes.UNAUTHORIZED) {
        return { status: StatusCodes.UNAUTHORIZED, ok: false, message: "Invalid email or password", mode: mode };
    }
    else if (response.ok) {
        return { status: StatusCodes.OK, ok: true, message: "User logged in", mode: mode };
    }

    return { status: StatusCodes.INTERNAL_SERVER_ERROR, ok: false, message: "An error occurred during login", mode: mode };
}

async function handleSignUp(authData, mode, processSendingSignUp) {
    let response;
    try {
        response = await processSendingSignUp(authData);
    } catch (error) {
        return { status: StatusCodes.BAD_REQUEST, ok: false, message: error.message, mode: mode };
    }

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

function isSignUpDataValid(authData) {
    if (authData.get('password') !== authData.get('confirmPassword')) {
        throw new Error("Passwords do not match");
    }
    if (!authData.has('phoneNumber') || authData.get('phoneNumber').trim() === '') {
        throw new Error("Phone number is required");
    }
    if (!authData.has('email') || !authData.get('email').trim() === "") {
        throw new Error("Valid email is required");
    }
    if (!authData.has('firstName') || !authData.get('firstName').trim()) {
        throw new Error("First name is required");
    }
    if (!authData.has('lastName') || !authData.get('lastName').trim()) {
        throw new Error("Last name is required");
    }

}



async function processSendingCustomerLogInRequest(authData) {
    const logInData = {
        email: authData.get('email'),
        password: authData.get('password')
    }

    return sendLogInCustomerRequest(logInData);
}

async function processSendingCustomerSignUpRequest(authData) {
    isSignUpDataValid(authData)


    const signUpData = {
        name: authData.get('firstName'),
        surname: authData.get('lastName'),
        phone: authData.get('phoneNumber'),
        email: authData.get('email'),
        password: authData.get('password')
    }

    return sendSignUpCustomerRequest(signUpData);
}

async function processSendingBusinessLogInRequest(authData) {

    const logInData = {
        email: authData.get('email'),
        password: authData.get('password')
    }

    return sendLogInBusinessRequest(logInData);
}

async function processSendingBusinessSignUpRequest(authData) {
    isSignUpDataValid(authData)
    const signUpData = {
        name: authData.get('firstName'),
        surname: authData.get('lastName'),
        phone: authData.get('phoneNumber'),
        email: authData.get('email'),
        password: authData.get('password')
    }

    return sendSignUpBusinessRequest(signUpData);
}

async function processSendingSpecialistLogInRequest(authData) {

    const logInData = {
        email: authData.get('email'),
        password: authData.get('password')
    }

    return sendLogInSpecialistRequest(logInData);
}

async function processSendingSpecialistSignUpRequest(authData) {
    isSignUpDataValid(authData)
    const signUpData = {
        name: authData.get('firstName'),
        surname: authData.get('lastName'),
        phone: authData.get('phoneNumber'),
        email: authData.get('email'),
        password: authData.get('password')
    }

    return sendSignUpSpecialistRequest(signUpData);
}