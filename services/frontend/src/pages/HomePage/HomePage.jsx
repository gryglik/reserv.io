import ImageView from '../../components/ImagePreview/ImageView';
import styles from './HomePage.module.css';
import noImage from "../../assets/photos/no_image.png"
import SearchBar from '../../components/SearchBar/SearchBar';

import classes from "./HomePage.module.css"

function SearchPanel() {
    return (
        <div className={classes.searchPanel}>
            <ImageView className images={[noImage, noImage, noImage]} />
            <SearchBar className={classes.foreground} />
        </div>
    );
}

export default function HomePage() {
    return <div className={styles.homePage}>
        <SearchPanel />
    </div>;
}