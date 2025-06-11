import classes from './Reservation.module.css';
import { useTranslation } from "react-i18next";
import CompactTile from '../CompactTile/CompactTile';

export default function Reservation({ reservationDetails }) {
    const isContentLoading = !reservationDetails;
    if (isContentLoading) {
        return <CompactTile isLoading={isContentLoading} className={classes.reservation} />;
    }

    return (
        <CompactTile isLoading={isContentLoading} className={classes.reservation}>
            <DateDisplay reservationDetails={reservationDetails} />
            <InformationPanel reservationDetails={reservationDetails} />
            <ButtonPanel reservationDetails={reservationDetails} />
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
    const startTime = (new Date(reservationDetails.startDateTime)).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const endTime = (new Date(reservationDetails.endDateTime)).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return (
        <div className={classes.informationPanel}>
            <h1>{reservationDetails.serviceName}</h1>
            <h2>{reservationDetails.businessName}</h2>
            <p>{startTime}-{endTime}</p>
            <p>{reservationDetails.location}</p>
        </div>);
}

function ButtonPanel({ reservationDetails }) {
    return <div className={classes.buttonPanel}>
        <button>Cancel</button>
        <button>Reschedule</button>
        <button>Contact</button>
    </div>;
}