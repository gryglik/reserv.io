import { redirect } from "react-router-dom";
import { logout } from "../../util/auth.js";

export async function action() {
    await logout();
    return redirect("/");
}