import noImage from "../../../assets/photos/no_image.jpg"
import SearchBar from '../../../components/SearchBar/SearchBar';
import ImageView from '../../../components/ImagePreview/ImageView';

import classes from './SearchPanel.module.css';

export default function SearchPanel() {
    return (
        <div className={classes.searchPanel}>
            <ImageView className={classes.slider} images={[noImage, noImage, noImage, noImage, noImage]} fade />
            <SearchBar className={classes.searchBar} />
        </div>
    );
}
