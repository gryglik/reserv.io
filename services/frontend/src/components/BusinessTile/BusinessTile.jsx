import classes from "./BusinessTile.module.css"
import { useState } from "react"
import { useTranslation } from "react-i18next"

export default function BusinessTile({ businessData }) {
    const [mode, setMode] = useState("information")

    return <div className={classes.businessTile}>
        <div className={classes.imageFrame}>
            <img src={businessData.imageSrc} />
        </div>
        <div className={classes.contentFrame}>
            <h1>{businessData.title}</h1>
            <hr />
            <ModeSwitcher setMode={setMode} currentMode={mode} />
            {mode === "services" && <ServicesTab businessData={businessData} />}
            {mode === "information" && <InformationTab businessData={businessData} />}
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

function ModeSwitcher({ currentMode, setMode }) {
    const { t } = useTranslation("components");

    return (
        <div className={classes.modeSwitcher}>
            <button disabled={currentMode === "services"} onClick={() => { setMode("services") }}>
                {t("services")}
            </button>
            <button disabled={currentMode === "information"} onClick={() => { setMode("information") }}>
                {t("information")}
            </button>
        </div>
    );
}