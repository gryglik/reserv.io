import noImage from "../../../assets/photos/no_image.jpg"
import SearchBar from '../../../components/SearchBar/SearchBar';
import ImageView from '../../../components/ImagePreview/ImageView';

import classes from './SearchPanel.module.css';

export default function SearchPanel() {
    return (
        <div className={classes.searchPanel}>
            <ImageView className images={[noImage, noImage, noImage]} fade />
            <div className={classes.foreground}>
                <SearchBar/>
            </div>
        </div>
    );
}
