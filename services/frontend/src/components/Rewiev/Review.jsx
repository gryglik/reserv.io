import StarsRating from "../StarsRating/StarsRating";

export default function Review({ review }) {
    return (
        <div>
            <StarsRating rating={review.rating} />
            <h1>{review.author}</h1>
            <p>{review.comment}</p>
        </div>
    );
}