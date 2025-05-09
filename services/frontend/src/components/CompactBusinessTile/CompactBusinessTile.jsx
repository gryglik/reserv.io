import Rating from '../Rating/Rating';

export default function CompactBusinessesTile({ businessInformation, onClick }) {
    return (<button>
        <div >
            {businessInformation && <><img src={businessInformation.mainImageURL} alt={businessInformation.name} />
                <h2>{businessInformation.name}</h2>
                <Rating rating={businessInformation.rating} />
                <p>{businessInformation.address}</p></>}


        </div>
    </button>);
}