
export const BookingContext = createContext({

    selectedServiceId: null,
    selectedPersonnelId: null,
    selectedDate: null,
    selectedTime: null,

    dateSelected: () => { },
    timeSelected: () => { },
    serviceSelected: () => { },
});

export default function BookingContextProvider({ children }) {
    const [selectedServiceId, setSelectedServiceId] = useState(null);
    const [selectedPersonnelId, setSelectedPersonnelId] = useState(null);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);

    function dateSelected(date) {
        setSelectedDate(date);
    }

    function timeSelected(time) {
        setSelectedTime(time);
    }

    function serviceSelected(serviceId, personnelId) {
        setSelectedPersonnelId(personnelId);
        setSelectedServiceId(serviceId);
    }

    const contextValue = {
        selectedServiceId,
        selectedPersonnelId,
        selectedDate,
        selectedTime,
        dateSelected,
        timeSelected,
        serviceSelected
    };

    return <BookingContext.Provider value={contextValue} >
        {children}
    </BookingContext.Provider >
}