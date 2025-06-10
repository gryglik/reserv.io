import RootLayout from "./layouts/RootLayout"
import BizLayout from "./layouts/BizLayout"
import ErrorPage from "./pages/ErrorPage"
import HomePage from "./pages/HomePage/HomePage"
import DashboardPage from "./pages/DashboardPage/DashboardPage"
import SearchPage from "./pages/SearchPage/SearchPage"
import AuthenticationPage from "./pages/AuthenticationPage/AuthenticationPage"
import BusinessPage from "./pages/BusinessPage/BusinessPage"
import BusinessBookPage from "./pages/BusinessBookPage/BusinessBookPage"
import BizHomePage from "./pages/BizHomePage/BizHomePage"
import BizMyBusinesses from "./pages/BizMyBusinesses/BizMyBusinesses"
import BizTimetable from "./pages/BizTimetable/BizTimetable"

import { createBrowserRouter, redirect } from "react-router-dom"
import { action as authenticationAction } from "./pages/AuthenticationPage/AuthenticationPage"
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
                { path: "search", element: <SearchPage /> },
                {
                    path: "dashboard",
                    element: <DashboardPage />,
                    loader: clientProtectedLoader  // Protected route for clients
                },
                {
                    path: "business/:businessId",
                    id: "business",
                    // loader: businessDataLoader,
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
                { index: true, element: <AuthenticationPage />, action: authenticationAction },
                { path: "logout", element: <LogOutPage /> },
            ]
        },
        {
            path: '/biz',
            element: <BizLayout />,
            loader: bizProtectedLoader,  // Protect all business routes
            children: [
                { index: true, element: <BizHomePage /> },
                { path: "mybusinesses", element: <BizMyBusinesses /> },
                { path: "timetable", element: <BizTimetable /> }
            ]
        }
    ])
}

async function isUserLoggedIn(userClass) {
    const response = await sendGetUserTypeRequest();
    const responseData = await response.json();
    if (response.ok && responseData.type == userClass) {
        return null;
    }

    return redirect('/auth');  // User is not logged in or not of the specified type
}

// Loader function for client protected routes
async function clientProtectedLoader() {
    return isUserLoggedIn("client");
}

// Loader function for business protected routes
async function bizProtectedLoader() {
    return isUserLoggedIn("business");
}