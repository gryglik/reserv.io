import classes from "./PersonnelIcon.module.css";

import { Link } from "react-router-dom";

export default function PersonnelIcon({ person, url, className }) {
    if (!url) {
        return <ImageWithName className={className} image={person.specialist_image_path} name={person.name} surname={person.surname} />;
    }
    return (
        <Link to={url} className={className}>
            <ImageWithName image={person.specialist_image_path} name={person.name} surname={person.surname} />
        </Link>
    );
}

function ImageWithName({ image, name, surname, className }) {
    return (
        <figure className={`${classes.imageWithName} ${className}`}>
            <div className={classes.personnelImageFrame}>
                <img src={image} alt={name} />
            </div>
            <figcaption><span>{name}</span> <span>{surname}</span></figcaption>
        </figure>
    );
}
