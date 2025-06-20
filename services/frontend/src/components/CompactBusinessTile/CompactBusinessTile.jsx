import Rating from '../Rating/Rating';
import CompactTile from '../CompactTile/CompactTile';

import classes from './CompactBusinessTile.module.css';
import ImageSlider from '../ImageSlider/ImageSlider';

export default function CompactBusinessesTile({ businessInformation, onClick }) {
    const isContentLoading = !businessInformation;

    return (
        <CompactTile isLoading={isContentLoading} className={classes.businessTile}>
            <button className={classes.business} onClick={onClick} disabled={isContentLoading}>
                {!isContentLoading && <>
                    <div className={classes.businessImageFrame}>
                        <ImageSlider images={businessInformation.image_paths} />
                    </div>
                    <h2>{businessInformation.name}</h2>
                    {/* <Rating rating={businessInformation.rating} /> */}
                    <p>{businessInformation.address}</p></>}
            </button>
        </CompactTile>
    );
}