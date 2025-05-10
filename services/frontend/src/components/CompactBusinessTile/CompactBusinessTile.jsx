import Rating from '../Rating/Rating';
import CompactTile from '../CompactTile/CompactTile';


export default function CompactBusinessesTile({ businessInformation, onClick }) {
    const isContentLoading = !businessInformation;

    return (
        <CompactTile isLoading={isContentLoading}>
            <button>
                {!isContentLoading && <><img src={businessInformation.mainImageURL} alt={businessInformation.name} />
                    <h2>{businessInformation.name}</h2>
                    <Rating rating={businessInformation.rating} />
                    <p>{businessInformation.address}</p></>}
            </button>
        </CompactTile>
    );
}