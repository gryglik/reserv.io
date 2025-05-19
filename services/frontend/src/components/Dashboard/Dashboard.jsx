import classes from "./Dashboard.module.css"
import TabViewBase from "../TabViewBase/TabViewBase";

export default function Dashboard({ className }) {
    const tabsHeaderContent = <UserProfile />;

    const tabsAndContents = [
        {
            tab: "My Reservations",
            content: <ReservationsTab />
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
            tabsHeaderContent={tabsHeaderContent}
            tabsClassName={classes.tabs}
            tabViewClassName={`${classes.tabView} ${className}`}
            buttonClass={classes.tabButton}
            buttonActiveClass={classes.tabButtonActive}
            tabsAndContents={tabsAndContents}
            tabsWithHeaderClassName={classes.tabsWithHeader}
        />

    );
}

function UserProfile() {
    return <div className={`${classes.tab} ${classes.userProfile}`}>User Profile</div>
}

function ReservationsTab() {
    return <div className={`${classes.tab} ${classes.reservationsTab}`}>Reservations Tab</div>
}

function ReviewsTab() {
    return <div className={`${classes.tab} ${classes.reviewsTab}`}>Reviews Tab</div>
}

function ProfileTab() {
    return <div className={`${classes.tab} ${classes.profileTab}`}>Profile Tab</div>
}