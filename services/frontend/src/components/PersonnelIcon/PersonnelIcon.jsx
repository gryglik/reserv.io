import classes from "./PersonnelIcon.module.css";

import { Link } from "react-router-dom";

export default function PersonnelIcon({ person, url }) {
    if (!url) {
        return <ImageWithName image={person.image} name={person.name} surname={person.surname} />;
    }
    return (
        <Link to={url} className>
            <ImageWithName image={person.image} name={person.name} surname={person.surname} />
        </Link>
    );
}

function ImageWithName({ image, name, surname }) {
    return (
        <figure>
            <div className={classes.personnelImageFrame}>
                <img src={image} alt={name} />
            </div>
            <figcaption>{name}<br />{surname}</figcaption>
        </figure>
    );
}
