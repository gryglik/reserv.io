export default function Reservation({ reservationDetails }) {
    return (
        <div>
            <h1>{reservationDetails.serviceName}</h1>
            <h2>{reservationDetails.businessName}</h2>
            <p>{reservationDetails.startDateTime}-{reservationDetails.endDateTime}</p>
            <p>{reservationDetails.location}</p>
        </div>
    );
}

function DateDisplay({ date }) {
    return <div>{date}</div>;
}

function InformationDisplay({ reservationDetails }) {
    return <div>{information}</div>;
}

function ButtonPanel({reservationDetails}) {
    return <div>
        <button>Cancel</button>
        <button>Reschedule</button>
        <button>Reschedule</button>
    </div>;
}