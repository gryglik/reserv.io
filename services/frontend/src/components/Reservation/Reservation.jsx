import classes from './Reservation.module.css';
import { useTranslation } from "react-i18next";
import CompactTile from '../CompactTile/CompactTile';
import { useState } from 'react';


export default function Reservation({ reservationDetails, onReservationCancel }) {
    const [isCanceling, setIsCanceling] = useState(false);

    const isContentLoading = !reservationDetails || isCanceling;
    if (isContentLoading) {
        return <CompactTile isLoading={isContentLoading} className={classes.reservation} />;
    }

    async function handleCancelButtonClick() {
        setIsCanceling(true);
        await onReservationCancel();
        setIsCanceling(false);
    }

    return (
        <CompactTile isLoading={isContentLoading} className={classes.reservation}>
            <DateDisplay reservationDetails={reservationDetails} />
            <InformationPanel reservationDetails={reservationDetails} />
            <ButtonPanel reservationDetails={reservationDetails} onReservationCancel={handleCancelButtonClick} />
        </CompactTile>
    );
}

function DateDisplay({ reservationDetails }) {
    const date = reservationDetails.date;
    const { t } = useTranslation("common");

    const dateObject = new Date(date);
    const dayNumber = dateObject.getDate();
    const monthNumber = dateObject.getMonth() + 1; // Months are zero-based in JavaScript
    return (
        <div className={classes.dateDisplay}>
            <h1>{dayNumber}</h1>
            <br />
            <h2>{t(`months.${monthNumber}`)}</h2>
        </div>);
}

function InformationPanel({ reservationDetails }) {
    return (
        <div className={classes.informationPanel}>
            <h1>{reservationDetails.service}</h1>
            <h2>{reservationDetails.specialist}</h2>
            <p>{reservationDetails.start_hour}-{reservationDetails.end_hour}</p>
            <p>{reservationDetails.status}</p>
        </div>);
}


function ButtonPanel({ reservationDetails, onReservationCancel }) {
    return <div className={classes.buttonPanel}>
        <button onClick={() => {
            const userConfirmed = window.confirm("Are you sure you want to cancel?");
            if (userConfirmed) {
                onReservationCancel(reservationDetails.id);
            }
        }}>Cancel</button>
        <button>Reschedule</button>
        <button>Contact</button>
    </div>;
}