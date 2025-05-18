export default function Review({ review }) {
    return (
        <div>
            <h1>{review.author}</h1>
            <p>{review.comment}</p>
            <p>{review.rating}</p>
        </div>
    );
}