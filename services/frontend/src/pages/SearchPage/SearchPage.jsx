import classes from "./SearchPage.module.css"

import SearchBar from "../../components/SearchBar/SearchBar"
import BusinessTile from "../../components/BusinessTile/BusinessTile";

export default function SearchPage() {
    const data = {
        title: "Barber Bartek",
        category: "Barber",
        address: "warszawa",
        services: ["golenie", "strzyzenie"],
        description: "gole gole gole"
    }

    return <BusinessTile businessData={data} />

    return (
        <div className={classes.searchPage}>
            <SearchBar />
            <div>
                <Filters />
                <main>
                    <Sort />
                    <SearchResults />
                </main>
            </div>
        </div>);
}

function Filters() {
    return <h1>Filters</h1>;
}

function Sort() {
    return <select />;
}

function SearchResults() {
    return <h1>results</h1>;
}