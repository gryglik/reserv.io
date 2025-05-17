import { useTranslation } from "react-i18next";
import classes from "./ServicesTile.module.css";
import { Link } from "react-router-dom";

function Service({ serviceData, businessId }) {
    return (
        <div className={classes.service}>
            <span>{serviceData.title}</span>
            <span>{serviceData.duration}</span>
            <span>{serviceData.price} {serviceData.currency}</span>
            <Link className={classes.bookLink} to={`/business/${businessId}/book?service=${serviceData.id}`}>Book</Link>
        </div>
    );
}
export default function ServicesTile({ businessData, className }) {
    const { t } = useTranslation("components");

    return <div className={classes.servicesTab + " " + className}>
        {businessData.services.map((service) =>
            <Service id={service.id} serviceData={service} businessId={businessData.id} />
        )}
    </div>
}