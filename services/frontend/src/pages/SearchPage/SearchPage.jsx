import classes from "./SearchPage.module.css"

import SearchBar from "../../components/SearchBar/SearchBar"
import BusinessTile from "../../components/BusinessTile/BusinessTile";
import { useIsScreenNarrow } from "../../hooks/useIsScreenNarrow"

export default function SearchPage() {
    const isNarrow = useIsScreenNarrow(1000);

    return (
        <div className={classes.searchPage}>
            <SearchBar className={classes.searchBar} />
            <div className={classes.filtersAndMainPanel}>
                {!isNarrow && <Filters className={classes.filters} />}
                <div className={classes.mainPanel}>
                    <Sort />
                    <SearchResults />
                </div>
            </div>
        </div>);
}

function Filters({ className }) {
    return <div className={className}><h1>Filters</h1></div>;
}

function Sort() {
    return <select />;
}

function SearchResults() {
    const data = {
        id: 1,
        imageSrc: "https://cdn.pixabay.com/photo/2018/04/05/02/52/room-3291779_1280.jpg",
        title: "Barber Bartek",
        category: "Barber",
        address: "warszawa",
        description: "gole gole gole",
        services: [
            {
                id: 3,
                title: "Golenie",
                duration: "1.5h",
                price: 100,
                currency: "zl"
            },
            {
                id: 2,
                title: "Masowanie",
                duration: "1.5h",
                price: 100,
                currency: "zl"
            },
            {
                id: 3,
                title: "Golenie",
                duration: "1.5h",
                price: 100,
                currency: "zl"
            },
            {
                id: 3,
                title: "Golenie",
                duration: "1.5h",
                price: 100,
                currency: "zl"
            },
            {
                id: 3,
                title: "Golenie",
                duration: "1.5h",
                price: 100,
                currency: "zl"
            },
            {
                id: 3,
                title: "Golenie",
                duration: "1.5h",
                price: 100,
                currency: "zl"
            },
            {
                id: 3,
                title: "Golenie",
                duration: "1.5h",
                price: 100,
                currency: "zl"
            },
            {
                id: 3,
                title: "Golenie",
                duration: "1.5h",
                price: 100,
                currency: "zl"
            },
            {
                id: 3,
                title: "Golenie",
                duration: "1.5h",
                price: 100,
                currency: "zl"
            },
            {
                id: 3,
                title: "Golenie",
                duration: "1.5h",
                price: 100,
                currency: "zl"
            },
            {
                id: 3,
                title: "Golenie",
                duration: "1.5h",
                price: 100,
                currency: "zl"
            },
            {
                id: 3,
                title: "Golenie",
                duration: "1.5h",
                price: 100,
                currency: "zl"
            },
            {
                id: 3,
                title: "Golenie",
                duration: "1.5h",
                price: 100,
                currency: "zl"
            },
        ]
    }

    return <div className={classes.searchResults}>
        <BusinessTile businessData={data} />
        <BusinessTile businessData={data} />
        <BusinessTile businessData={data} />
        <BusinessTile businessData={data} />
    </div>;
}
