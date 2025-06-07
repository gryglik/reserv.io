import { sendLogoutRequest } from "./ApiCalls.js";

export async function logout() {
    const response = await sendLogoutRequest();
    if (response.status !== 200) {
        console.error("Logout failed:", response);
        throw new Error("Logout failed");
    };
}