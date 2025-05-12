import classes from './ImageView.module.css';

function ScrollingImages({ images, fade }) {
    const imageClass = classes.imageFromScroll + (fade ? " " + classes.imageFade : "");

    return (
        <div className={classes.scrollingImages}>
            {images.map((image, index) => (
                <div key={index} className={classes.imageContainer}>
                    <img src={image} alt={`Image ${index + 1}`} className={imageClass} />
                </div>
            ))}
        </div>);
}

function ImageView({ images, className, fade }) {
    return (
        <div className={classes.imageView + " " + className}>
            <ScrollingImages fade={fade} images={images} />
            <ScrollingImages fade={fade} images={images} /> {/* two times to guarantee continous scroll*/}
        </div>);
}


export default ImageView;