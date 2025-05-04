import ImageView from '../../components/ImagePreview/ImageView';
import styles from './HomePage.module.css';
import noImage from "../../assets/photos/no_image.png"

export default function HomePage() {
    return <div className={styles.homePage}>
        <ImageView images={[noImage, noImage, noImage]} />
    </div>;
}