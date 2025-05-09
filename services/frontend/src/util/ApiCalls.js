import noImage from "../assets/photos/no_image.png"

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
