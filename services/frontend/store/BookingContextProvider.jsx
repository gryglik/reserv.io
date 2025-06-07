import React, { createContext, useState } from 'react';

export const BookingContext = createContext({

    selectedValues: {
        serviceId: undefined,
        personnelId: undefined,
        date: undefined,
        time: undefined
    },

    dateSelected: () => { },
    timeSelected: () => { },
    serviceSelected: () => { },
});

export default function BookingContextProvider({ children }) {
    const [selectedValues, setSelectedValues] = useState({
        serviceId: undefined,
        personnelId: undefined,
        date: undefined,
        time: undefined
    });

    function handleDateSelected(date) {
        setSelectedValues((prevValues) => ({
            ...prevValues,
            date: date,
            time: undefined,
        }));
    }

    function handleTimeSelected(time) {
        setSelectedValues((prevValues) => ({
            ...prevValues,
            time: time
        }));
    }

    function handleServiceSelected(serviceId, personnelId) {
        setSelectedValues((prevValues) => ({
            serviceId: serviceId,
            personnelId: personnelId,
            date: undefined,
            time: undefined
        }));
    }



    const contextValue = {
        selectedValues,
        handleDateSelected,
        handleTimeSelected,
        handleServiceSelected
    };

    return <BookingContext.Provider value={contextValue} >
        {children}
    </BookingContext.Provider >
}