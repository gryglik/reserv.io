import { StatusCodes } from "http-status-codes";

const API_BASE_URL = "http://localhost:8000"

export async function fetchPopularCategories(signal) {
    const mockCategories = [
        {
            id: 1,
            title: "Haircuts",
            imageURL: "https://cdn.pixabay.com/photo/2016/02/04/17/14/hairdresser-1179459_1280.jpg"
        },
        {
            id: 2,
            title: "Manicure",
            imageURL: "https://cdn.pixabay.com/photo/2016/02/04/17/14/hairdresser-1179459_1280.jpg"
        },
        {
            id: 3,
            title: "Massage",
            imageURL: "https://cdn.pixabay.com/photo/2016/02/04/17/14/hairdresser-1179459_1280.jpg"
        },
        {
            id: 4,
            title: "Manicure",
            imageURL: "https://cdn.pixabay.com/photo/2016/02/04/17/14/hairdresser-1179459_1280.jpg"
        },
        {
            id: 5,
            title: "Manicure",
            imageURL: "https://cdn.pixabay.com/photo/2016/02/04/17/14/hairdresser-1179459_1280.jpg"
        },
        {
            id: 6,
            title: "Manicure",
            imageURL: "https://cdn.pixabay.com/photo/2016/02/04/17/14/hairdresser-1179459_1280.jpg"
        },
        {
            id: 7,
            title: "Manicure",
            imageURL: "https://cdn.pixabay.com/photo/2016/02/04/17/14/hairdresser-1179459_1280.jpg"
        },
    ];

    return new Promise((resolve, reject) => {
        if (signal?.aborted) {
            return reject(new DOMException("Aborted", "AbortError"));
        }

        // return data after 2s
        const timerId = setTimeout(() => {
            resolve(mockCategories);
        }, 2000);

        // Set up abort handler to cancel timeout
        if (signal) {
            signal.addEventListener("abort", () => {
                clearTimeout(timerId);
                reject(new DOMException("Aborted", "AbortError"));
            });
        }
    });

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

export async function sendLogInRequest(logInData) {
    const link = API_BASE_URL + "/auth/login/client";

    const response = await fetch(link, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: 'include', // Add this to send and receive cookies
        body: JSON.stringify(logInData)
    });

    return response;
    // const data = await response.json();

    // console.log("loged in");
    // return new Response(JSON.stringify({ token: "ok" }), {
    //     status: StatusCodes.OK,
    //     headers: { "Content-Type": "application/json" }
    // });

}

export async function sendSignUpRequest(signUpData) {
    const link = API_BASE_URL + "/auth/register/client";

    const response = await fetch(link, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: 'include', // Add this to send and receive cookies
        body: JSON.stringify(signUpData)
    });

    return response;

    // console.log("signed up");
    // return new Response(JSON.stringify({ token: "ok" }), {
    //     status: StatusCodes.OK,
    //     headers: { "Content-Type": "application/json" }
    // });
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
    // console.log("checking loging status");
    // return new Promise((resolve) => {
    //     setTimeout(() => {
    //         resolve(new Response(JSON.stringify({
    //             name: "Jan",
    //             surname: "Kowalski",
    //             email: "testtest@gmail.com",
    //             phoneNumber: "+48123456789",
    //             isLoggedIn: true
    //         }), {
    //             status: StatusCodes.OK,
    //             headers: { "Content-Type": "application/json" }
    //         }));
    //     }, 1000);
    // });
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
    console.log("fetchAvailabilityForWeek", businessId, personnelId, weekStartDate);
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                businessId,
                personnelId,
                weekStartDate,
                availability: [
                    {
                        date: new Date(weekStartDate),
                        slots: [
                            { start: "09:00", end: "10:00" },
                            { start: "10:00", end: "11:00" },
                            { start: "11:00", end: "12:00" },
                        ],
                        percentageBooked: 0.2
                    },
                    {
                        date: new Date(weekStartDate + 24 * 60 * 60 * 1000),
                        slots: [
                            { start: "19:00", end: "20:00" },
                            { start: "20:00", end: "21:00" },
                            { start: "21:00", end: "22:00" },
                        ],
                        percentageBooked: 0.5
                    },
                    {
                        date: new Date(weekStartDate + 2 * 24 * 60 * 60 * 1000),
                        slots: [
                            { start: "09:00", end: "10:00" },
                            { start: "10:00", end: "11:00" },
                            { start: "11:00", end: "12:00" },
                        ],
                        percentageBooked: 0.8
                    },
                    {
                        date: new Date(weekStartDate + 3 * 24 * 60 * 60 * 1000),
                        slots: [
                            { start: "09:00", end: "10:00" },
                            { start: "10:00", end: "11:00" },
                            { start: "11:00", end: "12:00" },
                        ],
                        percentageBooked: 0.9
                    },
                    {
                        date: new Date(weekStartDate + 4 * 24 * 60 * 60 * 1000),
                        slots: [
                            { start: "09:00", end: "10:00" },
                            { start: "10:00", end: "11:00" },
                            { start: "11:00", end: "12:00" },
                        ],
                        percentageBooked: 1
                    },
                    {
                        date: new Date(weekStartDate + 5 * 24 * 60 * 60 * 1000),
                        slots: [
                            { start: "09:00", end: "10:00" },
                            { start: "10:00", end: "11:00" },
                            { start: "11:00", end: "12:00" },
                        ],
                        percentageBooked: 0.3
                    },
                    {
                        date: new Date(weekStartDate + 6 * 24 * 60 * 60 * 1000),
                        slots: [
                            { start: "09:00", end: "10:00" },
                            { start: "10:00", end: "11:00" },
                            { start: "11:00", end: "12:00" },
                        ],
                        percentageBooked: 0.4
                    }
                ]
            });
        }, 1000);
    });
}

export async function sendBookingRequest(personnelId, businessId, serviceId, date, time) {
    console.log("sendBookingRequest", personnelId, businessId, serviceId, date, time);
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(new Response(JSON.stringify({ success: true }), {
                status: StatusCodes.OK,
                headers: { "Content-Type": "application/json" }
            }));
        }, 2000);
    });

}