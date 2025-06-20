import classes from "./SearchPage.module.css"

import SearchBar from "../../components/SearchBar/SearchBar"
import BusinessTile from "../../components/BusinessTile/BusinessTile";
import { useIsScreenNarrow } from "../../hooks/useIsScreenNarrow"
import { sendSearchRequest } from "../../util/ApiCalls";
import { useFetch } from "../../hooks/useFetch";
import { useCallback } from "react";

export default function SearchPage() {
    const isNarrow = useIsScreenNarrow(1000);
    const what = undefined;
    const where = "Warsaw";
    const when = undefined;


    const fetchFunction = useCallback(() => sendSearchRequest(what, where, when), [what, where, when]);
    const [isFetching, error, searchResults] = useFetch(
        fetchFunction
        , [undefined, undefined, undefined])

    return (
        <div className={classes.searchPage}>
            {!isFetching && <SearchBar className={classes.searchBar} />}
            <div className={classes.mainPanel}>
                <SearchResults searchResults={searchResults} />
            </div>
        </div>);
}


function SearchResults({ searchResults }) {

    return <div className={classes.searchResults}>
        {searchResults.map((business, index) => (
            <BusinessTile businessData={business} key={business ? business.id : index} />
        ))}
    </div>;
}

// 