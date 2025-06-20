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
    const link = API_BASE_URL + "/salon/top/5";

    const response = await fetch(link, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: 'include',
    });

    return response;
}

export async function sendLogInRequest(logInData, userType) {
    const link = API_BASE_URL + "/auth/login/" + userType;

    const response = await fetch(link, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: 'include',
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

export async function sendLogInSpecialistRequest(logInData) {
    return sendLogInRequest(logInData, "specialist");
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
export async function sendSignUpSpecialistRequest(signUpData) {
    return sendSignUpRequest(signUpData, "specialist");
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
        credentials: 'include',
    });

    return response;
}

export async function sendBookingRequest(personelId, businessId, serviceId, date, time) {
    const link = API_BASE_URL + `/appointment/make?specialist_id=${personelId}&service_id=${serviceId}&date=${dateToString(date)}&start_time=${time.start_hour}&end_time=${time.end_hour}`;

    const response = await fetch(link, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: 'include',
    })

    return response;
}


export async function fetchUpcomingReservations() {
    const link = API_BASE_URL + "/appointment/for-logged-in-user";

    const response = await fetch(link, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: 'include',
    });

    return response;
}

export async function sendCancelReservationRequest(reservationId) {
    const link = API_BASE_URL + `/appointment/cancel-as-user?appointment_id=${reservationId}`;

    const response = await fetch(link, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: 'include',
    });

    return response;
}

export async function fetchPastReservations() {
    const link = API_BASE_URL + "/appointment/past/for-logged-in-user";

    const response = await fetch(link, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: 'include',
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

export async function fetchOwnerSalons() {
    const link = `${API_BASE_URL}/salon/owner`;

    const response = await fetch(link, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: 'include',
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch salons: ${response.statusText}`);
    }

    return response.json();
}

export async function sendCreateSalon(salonData) {
    const link = `${API_BASE_URL}/salon/create`;

    const response = await fetch(link, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: 'include',
        body: JSON.stringify(salonData),
    });

    return response;
}

export async function fetchSalonImage(imagePath) {
    const response = await fetch(imagePath, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch image: ${response.statusText}`);
    }

    const blob = await response.blob();
    return URL.createObjectURL(blob);
}

export async function uploadSalonImage(salonId, file) {
    const link = `${API_BASE_URL}/salon/upload?salon_id=${salonId}`;
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(link, {
        method: "POST",
        credentials: "include",
        body: formData,
    });

    if (!response.ok) {
        throw new Error("Nie udało się przesłać zdjęcia.");
    }

    return response.json();
}

export async function fetchAppointmentsForSalon(salonId) {
    const res = await fetch(`${API_BASE_URL}/appointment/for-salon?salon_id=${salonId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
    });
    if (!res.ok) throw new Error("Błąd pobierania wizyt");
    return await res.json();
}

export async function sendAddSpecialistRequest(email, salonId, imagesId) {
    const link = `${API_BASE_URL}/specialist/add?email=${encodeURIComponent(email)}&salon_id=${salonId}&images_id=${imagesId}`;

    const response = await fetch(link, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error(`Błąd dodawania specjalisty: ${response.statusText}`);
    }

    return response.json();
}

export async function deleteSpecialistRequest(specialistId) {
    const link = `${API_BASE_URL}/specialist/delete?specialist_id=${specialistId}`;

    const response = await fetch(link, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error(`Nie udało się usunąć specjalisty: ${response.statusText}`);
    }

    return response.json();
}

export async function fetchServiceTypes() {
    const link = API_BASE_URL + "/offer/service-types";

    const response = await fetch(link, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Błąd pobierania typów usług");
    }

    return response.json();
}

export async function fetchUserDetails() {
    const link = API_BASE_URL + "/user/details";

    const response = await fetch(link, {
        method: "GET",
        headers: {
        "Content-Type": "application/json",
        },
        credentials: "include",
    });

    return response;
}

export async function sendAddServiceRequest(serviceData) {
    const link = API_BASE_URL + "/offer/create-service";

    const response = await fetch(link, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(serviceData),
    });

    return response;
}

export async function addServiceToSpecialistOffer(serviceId, specialistId) {
    const url = `${API_BASE_URL}/offer/add-to-specialist-offer?service_id=${serviceId}&specialist_id=${specialistId}`;

    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
    });

    if (response.ok && response.status === 201) {
        return response.json();
    } else {
        const errorData = await response.json();
        throw new Error(errorData.message || "Błąd podczas dodawania usługi do specjalisty");
    }
}

export async function fetchSalonLastWeekIncomes(salonId) {
    const link = `${API_BASE_URL}/salon/last-week-incomes?salon_id=${salonId}`;

    const response = await fetch(link, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Błąd pobierania zarobków salonu");
    }

    return response.json();
}

export async function sendSearchRequest(what, where, when) {
    // const link = `${API_BASE_URL}/search?what=${encodeURIComponent(what)}&where=${encodeURIComponent(where)}&when=${encodeURIComponent(when)}`;
    let link = `${API_BASE_URL}/salon/browser/`;
    const params = new URLSearchParams();
    if (what) params.append("what", what);
    if (where) params.append("where", where);
    if (when) params.append("when", when);
    if (params.toString()) {
        link += `?${params.toString()}`;
    }

    const response = await fetch(link, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
    });

    return response;
}

export async function fetchAppointmentsForLoggedInSpecialist() {
    const link = `${API_BASE_URL}/appointment/for-logged-in-specialist`;

    const response = await fetch(link, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error(`Błąd pobierania wizyt: ${response.statusText}`);
    }

    return response.json();
}

export async function confirmAppointment(appointmentId) {
    const url = `${API_BASE_URL}/appointment/confirm?appointment_id=${appointmentId}`;

    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
    });

    if (response.ok) {
        return response.text();
    } else {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Błąd podczas potwierdzania wizyty");
    }
}

export async function cancelAppointmentAsSpecialist(appointmentId) {
    const url = `${API_BASE_URL}/appointment/cancel-as-specialist?appointment_id=${appointmentId}`;

    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
    });

    if (response.ok) {
        return response.text();
    } else {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Błąd podczas anulowania wizyty");
    }
}