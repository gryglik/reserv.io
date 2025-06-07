import HorizontalScroll from "../HorizontalScroll/HorizontalScroll";
import { useState, useRef } from "react";
import { fetchAvailabilityForWeek } from "../../util/ApiCalls";

export default function BookingForm({ businessId, serviceId, personelId }) {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedTime, setSelectedTime] = useState(null);

    const todaysDate = new Date();
    const fetchedWeeksAvailabitlity = useRef([]);

    function handleDateSelected(date) {
        setSelectedDate(date);
        setSelectedTime(null);
    }

    function handleTimeSelected(time) {
        setSelectedTime(time);
    }

    async function handleLoadMoreWeeks(page) {
        const howManyWeeksAreFetched = fetchedWeeksAvailabitlity.current.length;
        const howManyWeeksAreNeeded = page + 1; // pages are indexed from 0

        if (howManyWeeksAreFetched < howManyWeeksAreNeeded) {
            return await handleFetchingAvailability();
        }

    }

    async function handleFetchingAvailability() {

        try {
            const startDate = todaysDate.getTime() + fetchedWeeksAvailabitlity.current.length * 7 * 24 * 60 * 60 * 1000;
            const response = await fetchAvailabilityForWeek(businessId, personelId, startDate);
            fetchedWeeksAvailabitlity.current.push(response.availability);

            return convertAvailabilityToDateButtons(response.availability);
        } catch (error) {
            console.error("Error fetching availability:", error);
        }
    }

    function convertAvailabilityToDateButtons(availability) {
        return availability.map((daysAvailability) => <DayButton date={daysAvailability.date} onClick={() => handleDateSelected(daysAvailability.date)} percentageBooked={daysAvailability.percentageBooked} />)
    }

    const isAllSelected = selectedDate && selectedTime;
    return (
        <div>
            <HorizontalScroll
                children={[]}
                getMorePages={handleLoadMoreWeeks}
                totalPages={100}
            />
            {/* <HorizontalScroll
                selectedDate={selectedDate}
                onDateSelected={handleDateSelected}
            /> */}
            {isAllSelected &&
                <ConfirmationSection />
            }


        </div>
    );

}

function ConfirmationSection() {
    return <div>
        <h1>confir everything here</h1>
        <button>Confirm</button>
    </div>
}

function DayButton({ date, onClick, percentageBooked }) {
    return <button onClick={onClick}>{date.toDateString()} - {percentageBooked * 100}% booked</button>
}