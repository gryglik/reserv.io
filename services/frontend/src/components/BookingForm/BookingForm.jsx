import classes from "./BookingForm.module.css";

import { useState } from 'react';
import { Link, Form } from "react-router-dom";

const MOCK_TIME_DATA = [
    { time: "10:00" },
    { time: "11:00" },
    { time: "12:00" },
    { time: "13:00" },
    { time: "14:00" },
    { time: "15:00" },
    { time: "16:00" },
    { time: "17:00" },
    { time: "18:00" },
    { time: "19:00" },
    { time: "20:00" },
    { time: "21:00" }
];

export default function BookingForm() {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [timeOfDay, setTimeOfDay] = useState("Morning");
    const [selectedHour, setSelectedHour] = useState("12:00");



    return (
        <Form>
            <DateSelector selectedDate={selectedDate} onDateChange={setSelectedDate} />
            <TimeOfDaySelector timeOfDay={timeOfDay} onTimeOfDayChange={setTimeOfDay} />
            <HourSelector availableTimeSlots={MOCK_TIME_DATA} selectedHour={selectedHour} onHourChange={setSelectedHour} />
            <BookingSummary />
            <button>Book now</button>
        </Form>
    );

}

const HOW_MANY_DAYS_IN_FUTURE = 7;
function DateSelector({ selectedDate, onDateChange }) {
    const [baseDate, setBaseDate] = useState(new Date());

    return (
        <div>
            <h2>Select a Date</h2>
            <button onClick={handleLeftClick}>left</button>
            <div>
                {Array.from({ length: HOW_MANY_DAYS_IN_FUTURE }, (_, i) => {
                    const date = new Date(baseDate);
                    date.setDate(date.getDate() + i);
                    const isSelected = selectedDate.toDateString() === date.toDateString();
                    return (
                        <DayButton
                            key={i}
                            date={date}
                            isSelected={isSelected}
                            onClick={() => onDateChange(date)}
                        />
                    );
                })}
            </div>
            <button onClick={handleRightClick}>right</button>
        </div >
    );

    function handleLeftClick() {
        setBaseDate((prevDate) => {
            const newDate = new Date(prevDate);
            newDate.setDate(newDate.getDate() - HOW_MANY_DAYS_IN_FUTURE);
            return newDate;
        });
    }

    function handleRightClick() {
        setBaseDate((prevDate) => {
            const newDate = new Date(prevDate);
            newDate.setDate(newDate.getDate() + HOW_MANY_DAYS_IN_FUTURE);
            return newDate;
        });
    }
}

function DayButton({ date, isSelected, onClick }) {
    return (
        <button
            className={classes.dayButton + (isSelected ? " " + classes.selected : "")}
            onClick={onClick}
        // disabled={isSelected}
        >
            {date.getDate()}
        </button>
    );
}

function TimeOfDaySelector() {
    return <div>
        <button>Morning</button>
        <button>Afternoon</button>
        <button>Evening</button>
    </div>
}


function HourSelector({ availableTimeSlots, selectedHour, onHourChange }) {
    if (!availableTimeSlots || availableTimeSlots.length === 0) {
        return <div>No available time slots</div>;
    }

    return (
        <div>
            <h2>Select a Time</h2>
            <div>
                {availableTimeSlots.map((timeData, index) => {
                    const isSelected = selectedHour === timeData.time;
                    return (
                        <TimeButton
                            key={index}
                            time={timeData.time}
                            isSelected={isSelected}
                            onClick={() => onHourChange(timeData.time)}
                        />
                    );
                })}
            </div>
        </div>
    );

}
function TimeButton({ time, isSelected, onClick }) {


    return (
        <button
            className={classes.timeButton + (isSelected ? " " + classes.selected : "")}
            onClick={onClick}
        >
            {time}
        </button>
    );
}

function BookingSummary() {
    return (
        <div>
            <h2>Booking Summary</h2>

        </div>
    );

}
