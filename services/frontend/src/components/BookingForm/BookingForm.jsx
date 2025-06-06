import classes from "./BookingForm.module.css";
import React, { useState, useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Steps } from 'antd';
import i18n from "./../../util/i18n";
import BookingContextProvider from "../../../store/BookingContextProvider";
import { BookingContext } from "../../../store/BookingContextProvider";




export default function BookingForm() {
    const [currentStep, setCurrentStep] = useState(1);

    const { t } = useTranslation("bookingForm");
    const { selectedValues } = useContext(BookingContext);

    const ITEMS = [
        {
            title: t('bookingForm.selectService'),
            content: <SelectService />,

        },
        {
            title: t('bookingForm.selectDate'),
            content: <SelectDate />,

        },
        {
            title: t('bookiangForm.selectTime'),
            content: <SelectTime />,

        },
        {
            title: t('bookingForm.confirmBooking'),
            content: <ConfirmBooking />,

        }
    ]

    function handleNextButtonPress() {
        if (currentStep < ITEMS.length - 1 && isNextStepPossible()) {
            setCurrentStep(currentStep + 1);
        }
    }

    function isNextStepPossible() {

        switch (currentStep) {
            case 0:
                return selectedValues?.serviceId && selectedValues?.personnelId;
            case 1:
                return selectedValues?.date;
            case 2:
                return selectedValues?.time;
            default:
                return true;
        }
    }

    function handlePreviousButtonPress() {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    }

    return <div>
        <Steps
            current={currentStep}
            items={ITEMS}
        />
        <div>
            {ITEMS[currentStep].content}
        </div>
        <div>
            <button onClick={handlePreviousButtonPress} disabled={currentStep === 0}>Previous</button>
            <button onClick={handleNextButtonPress} disabled={currentStep === ITEMS.length - 1}>Next</button>
        </div>
    </div>
}


function SelectService() {
    return <h1>Select Service</h1>;
}

function SelectDate() {
    const { selectedValues, handleDateSelected } = useContext(BookingContext);
    console.log("Selected Values in SelectDate:", selectedValues);

    const onChange = (date) => {
        handleDateSelected(date);
        console.log(date.format('YYYY-MM-DD'));
    };

    return <div>
        <Calendar onChange={onChange} />
    </div>;
}

function SelectTime() {
    return <h1>Select Time</h1>;
}

function ConfirmBooking() {
    return <h1>Confirm Booking</h1>;
}