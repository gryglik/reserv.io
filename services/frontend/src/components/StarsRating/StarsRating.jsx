import classes from "./StarsRating.module.css";

export default function StarsRating({ rating }) {
    const stars = [];
    for (let i = 0; i < 5; i++) {
        if (i < rating) {
            stars.push(<span key={i} className={classes.star + " " + classes.filled}>★</span>);
        } else {
            stars.push(<span key={i} className={classes.star}>☆</span>);
        }
    }
    return <div className={classes.starsRating}>{stars}</div>;
}