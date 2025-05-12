import classes from './HowItWorksPanel.module.css';

import calendarIcon from '../../../assets/photos/homepage/calendar-blank-line-icon.svg'
import searchIcon from '../../../assets/photos/homepage/search-line-icon.svg'
import checkIcon from '../../../assets/photos/homepage/check-mark-circle-line-icon.svg'
import starIcon from '../../../assets/photos/homepage/star-empty-icon.svg'

import CompactTile from '../../../components/CompactTile/CompactTile';


function IconFrame({ src }) {
    return <div className={classes.iconFrame}>
        <img src={src} />
    </div>
}


function HowItWorksTile({ icon, heading, description }) {

    return <CompactTile className={classes.howItWorksTile}>
        <IconFrame src={icon} />
        <h1>{heading}</h1>
        <p>{description}</p>
    </CompactTile>
}

export default function HowItWorksPanel() {
    return (
        <div className={classes.howItWorksPanel}>
            <div className={classes.howItWorksTiles}>
                <HowItWorksTile
                    icon={calendarIcon}
                    heading={"Book online"}
                    description={"Book your appointment online in just a few clicks."}
                />
                <HowItWorksTile
                    icon={searchIcon}
                    heading={"Book online"}
                    description={"Book your appointment online in just a few clicks."}
                />
                <HowItWorksTile
                    icon={checkIcon}
                    heading={"Book online"}
                    description={"Book your appointment online in just a few clicks."}
                />
                <HowItWorksTile
                    icon={starIcon}
                    heading={"Book online"}
                    description={"Book your appointment online in just a few clicks."}
                />
            </div>
        </div >
    );
}