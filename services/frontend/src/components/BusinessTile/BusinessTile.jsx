import classes from "./BusinessTile.module.css"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"
import TabView from "../TabView/TabView"
import ServicesTile from "../ServicesTile/ServicesTile"

export default function BusinessTile({ businessData }) {
    const { t } = useTranslation("components");

    const tabsAndContents = [
        {
            tab: t("businessTile.informationTab"),
            content: <InformationTab businessData={businessData} />
        },
        {
            tab: t("businessTile.servicesTab"),
            content: <ServicesTile services={businessData.services} bookBaseURL={`/business/${businessData.id}/book`} className={classes.tab} />
        }
    ];

    return <div className={classes.businessTile}>
        <div className={classes.imageFrame}>
            <Link to={`/business/${businessData.id}`}>
                <img src={businessData.imageSrc} />
            </Link>
        </div>

        <div className={classes.contentFrame}>
            <Link to={`/business/${businessData.id}`}>
                <h1>{businessData.title}</h1>
            </Link>

            <TabView className={classes.TabView} tabsClassName={classes.tabsClassName} tabsContentClassName={classes.tabsContent} tabsAndContents={tabsAndContents}/>
        </div>

    </div>
}


function InformationTab({ businessData }) {
    const { t } = useTranslation("components");

    return (
        <div class>
            <h2>{businessData.category}</h2>
            <h5>{businessData.address}</h5>
            {/* <ServicesTags tags={businessData.services} /> */}
            <p>{businessData.description}</p>
        </div>
    );
}
