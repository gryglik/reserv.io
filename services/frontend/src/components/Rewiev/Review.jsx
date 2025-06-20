import classes from "./Review.module.css";

import StarsRating from "../StarsRating/StarsRating";

export default function Review({ review, className }) {
    return (
        <div className={`${classes.review} ${className || ""}`}>
            <div className={classes.reviewHeader}>
                <div>
                    <h1>{review.author}</h1>
                    <span className={classes.date}>{review.date}</span>
                </div>
                <StarsRating rating={review.rating} className={classes.starsRating} />
            </div>
            <p>{review.comment}</p>
        </div>
    );
}