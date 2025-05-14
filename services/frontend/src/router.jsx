import RootLayout from "./layouts/RootLayout"
import ErrorPage from "./pages/ErrorPage"
import HomePage from "./pages/HomePage/HomePage"
import DashboardPage from "./pages/DashboardPage/DashboardPage"
import LoginPage from "./pages/LogInPage/LogInPage"
import SignUpPage from "./pages/SignUpPage/SignUpPage"
import SearchPage from "./pages/SearchPage/SearchPage"
import { createBrowserRouter } from "react-router-dom"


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
            path: '/auth/',
            errorElement: <ErrorPage />,
            children: [
                { path: "log-in", element: <LoginPage /> },
                { path: "sign-up", element: <SignUpPage /> },
            ]
        }
    ])
}