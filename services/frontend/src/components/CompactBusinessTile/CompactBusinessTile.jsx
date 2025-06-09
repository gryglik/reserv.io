import Rating from '../Rating/Rating';
import CompactTile from '../CompactTile/CompactTile';

import classes from './CompactBusinessTile.module.css';

export default function CompactBusinessesTile({ businessInformation, onClick }) {
    const isContentLoading = !businessInformation;

    return (
        <CompactTile isLoading={isContentLoading} className={classes.businessTile}>
            <button className={classes.business} >
                {!isContentLoading && <>
                    <div className={classes.businessImageFrame}>
                        <img src={businessInformation.mainImageURL} alt={businessInformation.name} />
                    </div>
                    <h2>{businessInformation.name}</h2>
                    <Rating rating={businessInformation.rating} />
                    <p>{businessInformation.address}</p></>}
            </button>
        </CompactTile>
    );
}