import HorizontalScroll from "../HorizontalScroll/HorizontalScroll";
import { useState, useRef } from "react";
import { fetchAvailabilityForWeek, sendBookingRequest } from "../../util/ApiCalls";
import { StatusCodes } from "http-status-codes";

import classes from "./BookingForm.module.css"

export default function BookingForm({ businessId, serviceId, personelId }) {
    const [isBookingBeingSent, setIsBookingBeingSent] = useState(false);
    const [isBookingFinishedSuccessfully, setIsBookingFinishedSuccessfully] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);

    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedTime, setSelectedTime] = useState(null);
    const wasFirstWeekFetched = useRef(false);

    const todaysDate = new Date();
    const fetchedWeeksAvailabitlity = useRef([]);

    function handleDateSelected(date) {
        setSelectedDate(date);
        setSelectedTime(null);
    }

    function handleTimeSelected(time) {
        setSelectedTime(time);
    }

    async function handleConfirm() {
        setIsBookingBeingSent(true);
        const response = await sendBookingRequest(personelId, businessId, serviceId, selectedDate, selectedTime);
        if (response.status !== StatusCodes.OK) {
            console.error("Booking failed:", response);
            setIsBookingBeingSent(false);
            setErrorMessage("Booking failed");
            return;
        }
        setIsBookingBeingSent(false);
        setIsBookingFinishedSuccessfully(true);
    }

    async function handleLoadMoreWeeks(page) {
        const howManyWeeksAreFetched = fetchedWeeksAvailabitlity.current.length;
        const howManyWeeksAreNeeded = page + 1; // pages are indexed from 0

        if (howManyWeeksAreFetched < howManyWeeksAreNeeded) {
            return await handleFetchingAvailability();
        }

    }

    function convertDatesFromStringToObjects(availability) {
        for (let i = 0; i < availability.length; i++) {
            availability[i].date = new Date(availability[i].date);
            for (let j = 0; j < availability[i].slots.length; j++) {
                availability[i].slots[j].start = new Date(availability[i].slots[j].start);
                availability[i].slots[j].end = new Date(availability[i].slots[j].end);
            }
        }
        return availability;
    }

    async function handleFetchingAvailability() {

        try {
            const startDate = new Date(todaysDate.getTime() + fetchedWeeksAvailabitlity.current.length * 7 * 24 * 60 * 60 * 1000);
            const response = await fetchAvailabilityForWeek(businessId, personelId, startDate);
            const responseJson = await response.json();
            const mappedData = convertDatesFromStringToObjects(responseJson);
            fetchedWeeksAvailabitlity.current.push(mappedData);
            wasFirstWeekFetched.current = true;

            return convertAvailabilityToDateButtons(mappedData);
        } catch (error) {
            console.error("Error fetching availability:", error);
        }
    }

    function convertAvailabilityToDateButtons(availability) {
        return availability.map((daysAvailability) =>
            <DayButton
                date={daysAvailability.date}
                onClick={() => handleDateSelected(daysAvailability.date)}
                percentageBooked={daysAvailability.percentageBooked}
                isActive={daysAvailability.date.toDateString() === selectedDate.toDateString()}
            />)
    }

    function daysBetween(date1, date2) {
        const msPerDay = 1000 * 60 * 60 * 24;
        const timeDiff = Math.abs(date2 - date1);
        return Math.round(timeDiff / msPerDay);
    }

    function getTimeSlotsPerSelectedDate() {
        const indexIdFetchedWeeksAvailability = Math.floor(daysBetween(todaysDate, selectedDate) / 7);

        return fetchedWeeksAvailabitlity.current[indexIdFetchedWeeksAvailability].find(day => day.date.toDateString() === selectedDate.toDateString()).slots;
    }

    function convertArrayToArrayOfSubArrays(array, subArraySize) {
        const result = [];
        for (let i = 0; i < array.length; i += subArraySize) {
            result.push(array.slice(i, i + subArraySize));
        }
        return result;
    }

    let conditionalContent = [];

    if (isBookingBeingSent) {
        conditionalContent.push(<div>Sending booking request...</div>);
    }
    else if (isBookingFinishedSuccessfully) {
        conditionalContent.push(<div>Booking successful!</div>);
    }
    else if (errorMessage) {
        conditionalContent.push(<div>Error: {errorMessage}</div>);
    }
    else {
        conditionalContent.push(
            <h2 key="selectDate">Select a date:</h2>
        );

        conditionalContent.push(
            <HorizontalScroll
                children={[]}
                getMorePages={handleLoadMoreWeeks}
                totalPages={100}
                controlButtonClassName={classes.controlButton}
                horizonalScrollContainerClassName={classes.horizontalScrollContainer}
            />
        )

        if (wasFirstWeekFetched.current) {

            if (selectedDate) {
                const timeSlotsPerSelectedDate = getTimeSlotsPerSelectedDate();
                const timeSlotReactComponents = timeSlotsPerSelectedDate.map((timeSlot) =>
                    <TimeSlotButton key={timeSlot.id} timeSlot={timeSlot} onClick={() => handleTimeSelected(timeSlot)} />)
                const timeSlotsComponentsInSubArrays = convertArrayToArrayOfSubArrays(timeSlotReactComponents, 7);

                conditionalContent.push(<h2 key="selectTime">Select a time:</h2>);

                conditionalContent.push(<HorizontalScroll
                    children={timeSlotsComponentsInSubArrays}
                    totalPages={timeSlotsComponentsInSubArrays.length}
                />)

                if (selectedTime) {
                    conditionalContent.push(<ConfirmationSection onConfirm={handleConfirm} />);
                }
            }
        }
    }

    return (
        <div className={classes.bookingForm}>
            <h1>Book an appointment</h1>
            {conditionalContent}
        </div>
    );
}

function ConfirmationSection({ onConfirm }) {
    return <div className={classes.confirmationSection}>
        <h1>Confirm everything here</h1>
        <button className={'primary'} onClick={onConfirm}>Confirm</button>
    </div>;

}

function DayButton({ date, onClick, percentageBooked, isActive }) {
    return (
        <button
            className={`${classes.dayButton} ${isActive ? 'active' : ""}`}
            onClick={onClick}
        >
            {date.toDateString()} - {percentageBooked * 100}% booked
        </button>
    );
}

function TimeSlotButton({ timeSlot, onClick }) {
    return <button onClick={onClick}>{timeSlot.start_hour} - {timeSlot.end_hour}</button>
}