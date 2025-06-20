import classes from "./BusinessTile.module.css"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"
import TabView from "../TabView/TabView"
import ServicesTile from "../ServicesTile/ServicesTile"
import CompactTile from "../CompactTile/CompactTile"
import ImageSlider from "../ImageSlider/ImageSlider"

export default function BusinessTile({ businessData }) {
    const { t } = useTranslation("components");
    const isFetching = !businessData;

    if (isFetching) {
        return <CompactTile isLoading={isFetching} className={classes.businessTile} />;
    }
    else {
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

        return (
            <CompactTile isLoading={isFetching} className={classes.businessTile}>

                <div className={classes.imageFrame}>
                    <Link to={`/business/${businessData.id}`}>
                        <ImageSlider images={businessData.image_paths} />
                    </Link>
                </div>

                <div className={classes.contentFrame}>
                    <Link to={`/business/${businessData.id}`}>
                        <h1>{businessData.name}</h1>
                    </Link>

                    <TabView className={classes.TabView} tabsClassName={classes.tabsClassName} tabsContentClassName={classes.tabsContent} tabsAndContents={tabsAndContents} />
                </div>

            </CompactTile>);
    }
}


function InformationTab({ businessData}) {
    const { t } = useTranslation("components");

    return (
        <div className={classes.informationTab}>
            <h2>{businessData.category}</h2>
            <h5>{businessData.address}</h5>
            {/* <ServicesTags tags={businessData.services} /> */}
            <p>{businessData.description}</p>
        </div>
    );
}
