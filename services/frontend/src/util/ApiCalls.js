import { StatusCodes } from "http-status-codes";
import { dateToString } from "./dateOperations";

const API_BASE_URL = "http://localhost:8000"

export async function fetchPopularCategories() {
    const link = API_BASE_URL + "/info/types";

    const response = await fetch(link,
        {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: 'include'
        }
    )

    return response;

}

export async function fetchTopBusinesses() {
    const mockData = [
        {
            id: 1,
            name: "U Roberta",
            address: "ul. nie istnieje, 00-000 Warszawa",
            rating: {
                value: 4.5,
                numberOfRatings: 100
            },
            mainImageURL: "https://cdn.pixabay.com/photo/2017/05/26/10/25/barber-2345701_1280.jpg"
        },
        {
            id: 2,
            name: "U Roberta",
            address: "ul. nie istnieje, 00-000 Warszawa",
            rating: {
                value: 4.5,
                numberOfRatings: 100
            },
            mainImageURL: "https://cdn.pixabay.com/photo/2017/05/26/10/25/barber-2345701_1280.jpg"
        },


    ];

    return new Promise((resolve, reject) => {
        // return data after 2s
        const timerId = setTimeout(() => {
            resolve(mockData);
        }, 2000);
    });

}

export async function sendLogInRequest(logInData, userType) {
    const link = API_BASE_URL + "/auth/login/" + userType;

    const response = await fetch(link, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: 'include', // Add this to send and receive cookies
        body: JSON.stringify(logInData)
    });

    return response;

}

export async function sendSignUpRequest(signUpData, userType) {
    const link = API_BASE_URL + "/auth/register/" + userType;

    const response = await fetch(link, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: 'include', // Add this to send and receive cookies
        body: JSON.stringify(signUpData)
    });

    return response;

}

export async function sendLogInCustomerRequest(logInData) {
    return sendLogInRequest(logInData, "client");
}

export async function sendLogInBusinessRequest(logInData) {
    return sendLogInRequest(logInData, "owner");
}

export async function sendLoginStatusRequest() {
    const link = API_BASE_URL + "/user/type";

    const response = await fetch(link, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: 'include', // Add this to send and receive cookies
    });

    return response;
}

export async function sendSignUpCustomerRequest(signUpData) {
    return sendSignUpRequest(signUpData, "client");
}
export async function sendSignUpBusinessRequest(signUpData) {
    return sendSignUpRequest(signUpData, "owner");
}

export async function sendGetUserTypeRequest() {
    const link = API_BASE_URL + "/user/type";

    const response = await fetch(link, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: 'include',
    });

    return response;
}

export async function sendLogoutRequest() {
    const link = API_BASE_URL + "/auth/logout";
    const response = await fetch(link, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: 'include', // Add this to send and receive cookies
    });

    return response;

    // console.log("logging out");
    // return new Promise((resolve) => {
    //     setTimeout(() => {
    //         resolve(new Response(JSON.stringify({ success: true }), {
    //             status: StatusCodes.OK,
    //             headers: { "Content-Type": "application/json" }
    //         }));
    //     }, 1000);
    // });
}

export async function fetchAvailabilityForWeek(businessId, personnelId, weekStartDate) {
    const endDate = new Date(weekStartDate);
    endDate.setDate(endDate.getDate() + 6);
    const link = API_BASE_URL + `/timeslot/free/for-specialist?specialist_id=${personnelId}&start_date=${dateToString(weekStartDate)}&end_date=${dateToString(endDate)}`;

    const response = await fetch(link, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: 'include', // Add this to send and receive cookies
    });

    return response;
}

export async function sendBookingRequest(personelId, businessId, serviceId, date, time) {
    const link = API_BASE_URL + `/appointment/make?specialist_id=${personelId}&service_id=${serviceId}&date=${dateToString(date)}&start_time=${time.start}&end_time=${time.end}`;
    // console.log("sendBookingRequest", personnelId, businessId, serviceId, date, time);
    // return new Promise((resolve) => {
    //     setTimeout(() => {
    //         resolve(new Response(JSON.stringify({ success: true }), {
    //             status: StatusCodes.OK,
    //             headers: { "Content-Type": "application/json" }
    //         }));
    //     }, 2000);
    // });

}

export async function fetchUpcomingReservations() {
    const link = API_BASE_URL + "/appointment/for-logged-in-user";

    const response = await fetch(link, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: 'include', // Add this to send and receive cookies
    });

    return response;
}

export async function sendCancelReservationRequest(reservationId) {
    const link = API_BASE_URL + `/appointment/cancel?appointment_id=${reservationId}`;

    const response = await fetch(link, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: 'include', // Add this to send and receive cookies
    });

    return response;
}

export async function fetchPastReservations() {
    const link = API_BASE_URL + "/appointment/for-logged-in-user";
    // const link = API_BASE_URL + "/appointment/past/for-logged-in-user"; <- @TODO: switch to this when backend starts working properly

    const response = await fetch(link, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: 'include', // Add this to send and receive cookies
    });

    return response;
}

export async function fetchBusinessDetails(businessId) {
    const link = API_BASE_URL + "/salon?salon_id=" + businessId;
    const response = await fetch(link, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: 'include',
    });

    return response;
}

export async function fetchReviews(businessId) {

    // return new Promise((resolve) => {
    //     setTimeout(() => {
    //         resolve(new Response(JSON.stringify({ success: true, data: MOCK_DATA_REVIEWS }), {
    //             status: StatusCodes.OK,
    //             headers: { "Content-Type": "application/json" }
    //         }));
    //     }, 2000);
    // });
}