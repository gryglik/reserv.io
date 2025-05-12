export default function Rating({ rating }) {
    return <div>
        <progress className="rating" value={rating.value} max="5" />
        <span className="rating">{rating.numberOfRatings}</span>
    </div>;
}