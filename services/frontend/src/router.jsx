import RootLayout from "./layouts/RootLayout"
import ErrorPage from "./pages/ErrorPage"
import HomePage from "./pages/HomePage/HomePage"
import DashboardPage from "./pages/DashboardPage/DashboardPage"
import SearchPage from "./pages/SearchPage/SearchPage"
import AuthenticationPage from "./pages/AuthenticationPage/AuthenticationPage"
import { createBrowserRouter } from "react-router-dom"
import { action as authenticationAction } from "./pages/AuthenticationPage/AuthenticationPage"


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
            ]
        },
        {
            path: '/auth',
            errorElement: <ErrorPage />,
            element: <AuthenticationPage />,
            action: authenticationAction
        }
    ])
}