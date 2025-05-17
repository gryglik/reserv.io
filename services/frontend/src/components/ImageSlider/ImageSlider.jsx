import { useState } from 'react';
import classes from "./ImageSlider.module.css";

export default function ImageSlider({ images, className }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    function moveToNextImage() {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }

    function moveToPreviousImage() {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    }

    return (
        <div className={classes.imageSlider + " " + className}>
            <button onClick={moveToNextImage} className={classes.prevButton}>{"<"}</button>
            <img src={images[currentIndex]} alt={`Slide ${currentIndex}`} />
            <button onClick={moveToPreviousImage} className={classes.nextButton}>{">"}</button>
        </div>
    );
}