import classes from "./BusinessTile.module.css"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"
import TabView from "../TabView/TabView"

export default function BusinessTile({ businessData }) {
    const { t } = useTranslation("components");

    const tabsAndContents = [
        {
            tab: t("businessTile.informationTab"),
            content: <InformationTab businessData={businessData} />
        },
        {
            tab: t("businessTile.servicesTab"),
            content: <ServicesTab businessData={businessData} />
        }
    ];

    return <div className={classes.businessTile}>
        <div className={classes.imageFrame}>
            <Link to={`/business/${businessData.id}`}><img src={businessData.imageSrc} /></Link>
        </div>
        <div className={classes.contentFrame}>
            <Link to={`/business/${businessData.id}`} className={classes.businessTitle}>
                <h1>{businessData.title}</h1>
            </Link>
            <TabView tabsAndContents={tabsAndContents} className={classes.servicesTabView} />
        </div>
    </div>
}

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
function ServicesTab({ businessData }) {
    const { t } = useTranslation("components");

    return <div className={classes.tab + " " + classes.servicesTab}>
        {businessData.services.map((service) =>
            <Service id={service.id} serviceData={service} businessId={businessData.id} />
        )}
    </div>
}


function InformationTab({ businessData }) {
    const { t } = useTranslation("components");

    return (
        <div className={classes.tab}>
            <h1>{businessData.category}</h1>
            <h2>{businessData.address}</h2>
            {/* <ServicesTags tags={businessData.services} /> */}
            <p>{businessData.description}</p>
        </div>
    );
}
