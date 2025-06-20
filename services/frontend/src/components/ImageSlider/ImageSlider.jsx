import { useState } from 'react';
import classes from "./ImageSlider.module.css";
import { Carousel } from 'antd';


export default function ImageSlider({ images, className }) {
    return (
        <Carousel arrows infinite={false} className={classes.imageSlider + " " + className} >
            {
                images.map((image, index) => (
                    <div key={index} className={classes.imageSlider + " " + className}>
                        <img src={image} alt={`Slide ${index}`} />
                    </div>
                ))
            }
        </Carousel >
    );
}