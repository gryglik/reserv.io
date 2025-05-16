import classes from "./BusinessTile.module.css"
import { useState } from "react"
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
            <Link to={`/business/${businessData.id}`}>
                <img src={businessData.imageSrc} />
            </Link>
        </div>

        <div className={classes.contentFrame}>
            <Link to={`/business/${businessData.id}`}><h1>{businessData.title}</h1></Link>
            <TabView tabsAndContents={tabsAndContents} />
        </div>
    </div>
}

function ServicesTab({ businessData }) {
    const { t } = useTranslation("components");

    return <div>
        service A   100zl;
    </div>
}

function InformationTab({ businessData }) {
    const { t } = useTranslation("components");

    return (
        <div className={classes.informationTab}>
            <h2>{businessData.category}</h2>
            <h2>{businessData.address}</h2>
            {/* <ServicesTags tags={businessData.services} /> */}
            <p>{businessData.description}</p>
        </div>
    );
}
