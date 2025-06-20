import RootLayout from "./layouts/RootLayout"
import BizLayout from "./layouts/BizLayout"
import SpecialistLayout from "./layouts/SpecialistLayout"
import ErrorPage from "./pages/ErrorPage"
import HomePage from "./pages/HomePage/HomePage"
import DashboardPage from "./pages/DashboardPage/DashboardPage"
import SearchPage from "./pages/SearchPage/SearchPage"
import AuthenticationPage from "./pages/AuthenticationPage/AuthenticationPage"
import BusinessPage from "./pages/BusinessPage/BusinessPage"
import BusinessBookPage from "./pages/BusinessBookPage/BusinessBookPage"
import BizStatistics from "./pages/BizStatistics/BizStatistics"
import BizMyBusinesses from "./pages/BizMyBusinesses/BizMyBusinesses"
import BizTimetable from "./pages/BizTimetable/BizTimetable"
import BizAddNewBusiness from "./pages/BizAddNewBusiness/BizAddNewBusiness"
import BizBusiness from "./pages/BizBusiness/BizBusiness"
import SpecialistAppointments from "./pages/SpecialistAppointments/SpecialistAppointments"
import { createBrowserRouter, redirect } from "react-router-dom"
import { customerAction as authenticationCustomerAction, businessAction as authenticationBusinessAction, specialistAction as authenticationSpecialistAction } from "./pages/AuthenticationPage/AuthenticationPage"
import { loader as businessDataLoader } from "./pages/BusinessPage/BusinessPage"

import { sendGetUserTypeRequest } from "./util/ApiCalls"

import LogOutPage from "./pages/LogOutPage/LogOutPage"

export function prepareRouter() {
    return createBrowserRouter([
        {
            path: '/',
            element: <RootLayout />,
            errorElement: <ErrorPage />,
            children: [
                { index: true, element: <HomePage /> },
                { 
                    path: "search",
                    element: <SearchPage /> 
                },
                {
                    path: "dashboard",
                    element: <DashboardPage />,
                    loader: clientProtectedLoader  // Protected route for clients
                },
                {
                    path: "business/:businessId",
                    id: "business",
                    loader: businessDataLoader,
                    children: [
                        { index: true, element: <BusinessPage /> },
                        {
                            path: "book",
                            element: <BusinessBookPage />,
                            loader: clientProtectedLoader  // Protected route for clients
                        }
                    ]
                }
            ]
        },
        {
            path: '/auth',
            errorElement: <ErrorPage />,
            children: [
                { index: true, element: <AuthenticationPage />, action: authenticationCustomerAction },
                { path: "business", element: <AuthenticationPage />, action: authenticationBusinessAction },
                { path: "specialist", element: <AuthenticationPage />, action: authenticationSpecialistAction },
                { path: "logout", element: <LogOutPage /> },
            ]
        },
        {
            path: '/biz',
            element: <BizLayout />,
            loader: bizProtectedLoader,  // Protect all business routes
            children: [
                { index: true, loader: () => redirect('/biz/mybusinesses')},
                { path: "statistics", element: <BizStatistics /> },
                { path: "mybusinesses", element: <BizMyBusinesses /> },
                { path: "timetable", element: <BizTimetable /> },
                { path: "mybusiness/:businessId", element: <BizBusiness />},
            ]
        },
        {
            path: '/addnewbusiness',
            errorElement: <ErrorPage />,
            element: <BizAddNewBusiness />,
            loader: bizProtectedLoader,
        },
        {
            path: '/specialist',
            errorElement: <ErrorPage />,
            element: <SpecialistLayout />,
            loader: specialistProtectedLoader,
            children: [
                { index: true, loader: () => redirect('/specialist/appointments')},
                { path: "appointments", element: <SpecialistAppointments /> },
            ]
        }
    ])
}

function handleRedirectToAuthPage(userClass, request) {
    const url = new URL(request.url);
    const returnTo = url.pathname + url.search;
    const encodedReturnTo = encodeURIComponent(returnTo);

    if (userClass === "client") {
        return redirect(`/auth?returnTo=${encodedReturnTo}`);
    }
    else if (userClass === "owner") {
        return redirect(`/auth/business?returnTo=${encodedReturnTo}`);
    }
    else if (userClass == "specialist") {
        return redirect(`/auth/specialist?returnTo=${encodedReturnTo}`);
    }
}

async function isUserLoggedIn(userClass, request) {
    const response = await sendGetUserTypeRequest();
    if (!response.ok) {
        // If the request fails, redirect to auth page
        return handleRedirectToAuthPage(userClass, request);
    } else {
        try {
            const responseData = await response.json();
            if (responseData.type !== userClass) {
                return handleRedirectToAuthPage(userClass, request);
            }
            return null;
        } catch (error) {
            console.error("Error parsing response data:", error);
            throw new Error("Failed to parse user type response");
        }
    }

}

// Loader function for client protected routes
async function clientProtectedLoader({ request }) {
    return isUserLoggedIn("client", request);
}

// Loader function for business protected routes
async function bizProtectedLoader({ request }) {
    return isUserLoggedIn("owner", request);
}


async function specialistProtectedLoader({ request }) {
    return isUserLoggedIn("specialist", request);
}