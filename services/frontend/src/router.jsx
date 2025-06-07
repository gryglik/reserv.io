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

import { createBrowserRouter } from "react-router-dom"
import { action as authenticationAction } from "./pages/AuthenticationPage/AuthenticationPage"
import { loader as businessDataLoader } from "./pages/BusinessPage/BusinessPage"

import { action as logOutAction } from "./pages/LogOutPage/LogOutPage"

export function prepareRouter() {
    return createBrowserRouter([
        {
            path: '/',
            element: <RootLayout />,
            errorElement: <ErrorPage />,
            children: [
                { index: true, element: <HomePage /> },
                { path: "search", element: <SearchPage /> },
                { path: "dashboard", element: <DashboardPage /> },
                {
                    path: "business/:businessId",
                    id: "business",
                    loader: businessDataLoader,
                    children: [
                        { index: true, element: <BusinessPage /> },
                        { path: "book", element: <BusinessBookPage /> }
                    ]
                }
            ]
        },
        {
            path: '/auth',
            errorElement: <ErrorPage />,
            action: authenticationAction,
            children: [
                { index: true, element: <AuthenticationPage /> },
                { path: "logout", action: logOutAction },
            ]
        },
        {
            path: '/biz',
            element: <BizLayout />,
            children: [
                { index: true, element: <BizHomePage /> },
                { path: "mybusinesses", element: <BizMyBusinesses /> },
                { path: "timetable", element: <BizTimetable /> }
            ]
        }
    ])
}