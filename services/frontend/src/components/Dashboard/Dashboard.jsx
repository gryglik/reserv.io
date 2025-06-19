import classes from "./Dashboard.module.css"
import TabViewBase from "../TabViewBase/TabViewBase";
import Reservation from "../Reservation/Reservation";
import Review from "../Rewiev/Review";
import { fetchUpcomingReservations, sendCancelReservationRequest, fetchPastReservations } from "../../util/ApiCalls";
import { useFetch } from "../../hooks/useFetch";
import { Link } from "react-router-dom";

export default function Dashboard({ className }) {
    const tabsHeaderContent = <UserProfile />;
    const [isFetchingUpcommingReservations, errorUpcommingReservations, upcomingReservations] = useFetch(
        fetchUpcomingReservations, [undefined, undefined, undefined]);
    const [isFetchingPastReservations, errorPastReservations, pastReservations] = useFetch(
        fetchPastReservations, [undefined, undefined, undefined]);



    const tabsAndContents = [
        {
            tab: "My Reservations",
            content: <ReservationsTab upcomingReservations={upcomingReservations} pastReservations={pastReservations} />
        },
        {
            tab: "My Reviews",
            content: <ReviewsTab />
        },
        {
            tab: "My Profile",
            content: <ProfileTab />
        }
    ];

    return (
        <TabViewBase
            tabViewClassName={`${classes.tabView} ${className}`}
            tabsWithHeaderClassName={classes.tabsWithHeader}
            tabsClassName={classes.tabs}
            tabsContentClassName={classes.tabsContent}
            tabsHeaderContent={tabsHeaderContent}
            tabsAndContents={tabsAndContents}
        />

    );
}

function UserProfile() {
    return <div className={`${classes.userProfile}`}>User Profile</div>
}

const MOCK_RESERVATIONS = [{
    reservationId: '12345',
    serviceName: 'Golenie brody i wąsów',
    businessName: 'Barber Shop u Henia',
    startDateTime: '2023-10-01T10:00:00Z',
    endDateTime: '2023-10-01T11:00:00Z',
    location: 'Warszawa, ul. Plac Politechniki 1',
},
{
    reservationId: '12345',
    serviceName: 'Golenie brody i wąsów',
    businessName: 'Barber Shop u Henia',
    startDateTime: '2023-10-01T10:00:00Z',
    endDateTime: '2023-10-01T11:00:00Z',
    location: 'Warszawa, ul. Plac Politechniki 1',
}];



function ReservationsTab({ upcomingReservations, pastReservations }) {

    return <div className={`${classes.tab} ${classes.reservationsTab}`}>
        <h1>Upcomming Reservations</h1>
        <div className={classes.list}>
            <Reservations reservations={upcomingReservations} />
        </div>

        <h1>Past Reservations</h1>
        <div className={classes.list}>
            <Reservations reservations={pastReservations} />
        </div>

    </div>
}

function Reservations({ reservations }) {
    async function handleReservationCancel(id) {
        await sendCancelReservationRequest(id);
        window.location.reload();

    }

    return (
        <div className={classes.reservationsList}>
            {reservations.map((reservation, index) => (
                <Reservation
                    reservationDetails={reservation}
                    key={reservation?.id || index}
                    onReservationCancel={() => handleReservationCancel(reservation.id)}
                />
            ))}
        </div>
    );
}


const MOCK_REVIEWS = [
    {
        id: 1,
        author: "Kowalski Jan",
        rating: 5,
        comment: "Świetna obsługa!",
        date: "2023-10-01"
    },
    {
        id: 2,
        author: "Nowak Anna",
        rating: 4,
        comment: "Bardzo zadowolona z usług.",
        date: "2023-10-02"
    }
]


function ReviewsTab() {
    return <div className={`${classes.tab} ${classes.reviewsTab}`}>
        <h1>Appointments To Review</h1>
        <div className={classes.list}>
            {MOCK_RESERVATIONS.map(reservation => (
                <Reservation reservationDetails={reservation} key={reservation.reservationId} />
            ))}
        </div>

        <h1>My Reviews</h1>
        <div className={classes.list}>
            {MOCK_REVIEWS.map(review => (
                <Review review={review} key={review.id} />
            ))}
        </div>
        <button>See more</button>
    </div>
}

function ProfileTab() {
    return (
        <div className={`${classes.tab} ${classes.profileTab}`}>
            <Link to={"/auth/logout"}>Logout</Link>
        </div>
    )
}