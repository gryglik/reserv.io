import { useFetch } from '../../../hooks/useFetch';
import { fetchTopBusinesses } from '../../../util/ApiCalls';


import classes from "./TopBusinessesPanel.module.css"
import CompactBusinessesTile from '../../../components/CompactBusinessTile/CompactBusinessTile';

export default function TopBusinessesPanel() {
    const [isFetching, error, businesses] = useFetch(
        fetchTopBusinesses, [undefined, undefined, undefined]);

    return (
        <div className={classes.topBusinessesPanel}>
            <h1>Top Businesses</h1>
            <div className={classes.businessesGrid}>
                {businesses.map((business, index) => (
                    <CompactBusinessesTile businessInformation={business} key={business ? business.id : index} onClick={() => { }} />
                ))}
            </div>


        </div>
    );
}