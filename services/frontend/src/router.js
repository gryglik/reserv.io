import RootLayout from "./layouts/RootLayout"
import ErrorPage from "./pages/ErrorPage"
import HomePage from "./pages/HomePage/HomePage"
import DashboardPage from "./pages/DashboardPage/DashboardPage"
import LoginPage from "./pages/LoginPage/LoginPage"
import SearchPage from "./pages/SearchPage/SearchPage"
import { createBrowserRouter } from "react-router-dom"


export default function prepareRouter() {
    return createBrowserRouter([
        {
            path: '/',
            element: <RootLayout />,
            errorElement: <ErrorPage />,
            children: [
                { index: '', element: <HomePage /> },
                { path: "search", element: <SearchPage /> },
                { path: "dashboard", element: <DashboardPage /> },
                { path: "login", element: <LoginPage /> }
            ]
        }
    ])
}