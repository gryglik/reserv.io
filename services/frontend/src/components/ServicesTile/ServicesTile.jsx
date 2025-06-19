import { useTranslation } from "react-i18next";
import classes from "./ServicesTile.module.css";
import { Link } from "react-router-dom";

function Service({ serviceData, bookBaseURL }) {
    return (
        <div className={classes.service}>
            <span>{serviceData.title}</span>
            <span>{serviceData.duration}</span>
            <span>{serviceData.price} {serviceData.currency}</span>
            <button className='primary'>
                <Link className={classes.bookLink} to={bookBaseURL + `?service=${serviceData.id}`}>Book</Link>
            </button>
        </div>
    );
}
export default function ServicesTile({ services, bookBaseURL, className }) {
    const { t } = useTranslation("components");

    return <div className={classes.servicesTile + " " + className}>
        {services.map((service, index) =>
            <>
                <Service id={service.id} serviceData={service} bookBaseURL={bookBaseURL} />
                {index !== services.length - 1 && <hr />}
            </>
        )}
    </div>
}