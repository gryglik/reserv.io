import { useFetch } from '../../../hooks/useFetch';
import { fetchTopBusinesses } from '../../../util/ApiCalls';
import { useNavigate } from 'react-router-dom';


import classes from "./TopBusinessesPanel.module.css"
import CompactBusinessesTile from '../../../components/CompactBusinessTile/CompactBusinessTile';

export default function TopBusinessesPanel() {
    const [isFetching, error, businesses] = useFetch(
        fetchTopBusinesses, [undefined, undefined, undefined]);
    const navigate = useNavigate();

    return (
        <div className={classes.topBusinessesPanel}>
            <h1>Top Businesses</h1>
            <div className={classes.businessesGrid}>
                {businesses.map((business, index) => (
                    <CompactBusinessesTile businessInformation={business} key={business ? business.id : index} onClick={() => { navigate(`/business/${business.id}`) }} />
                ))}
            </div>


        </div>
    );
}