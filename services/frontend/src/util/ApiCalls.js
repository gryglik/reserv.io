import { StatusCodes } from "http-status-codes";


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
            id: 2,
            title: "Manicure",
            imageURL: "https://cdn.pixabay.com/photo/2016/02/04/17/14/hairdresser-1179459_1280.jpg"
        },
        {
            id: 2,
            title: "Manicure",
            imageURL: "https://cdn.pixabay.com/photo/2016/02/04/17/14/hairdresser-1179459_1280.jpg"
        },
        {
            id: 2,
            title: "Manicure",
            imageURL: "https://cdn.pixabay.com/photo/2016/02/04/17/14/hairdresser-1179459_1280.jpg"
        },
        {
            id: 2,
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
    console.log("loged in");
    return new Response(JSON.stringify({ message: "ok" }), {
        status: StatusCodes.OK,
        headers: { "Content-Type": "application/json" }
    });

}

export async function sendSignUpRequest(signUpData) {
    console.log("signed up");
    return new Response(JSON.stringify({ message: "ok" }), {
        status: StatusCodes.OK,
        headers: { "Content-Type": "application/json" }
    });
}