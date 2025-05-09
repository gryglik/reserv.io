import ImageView from '../../components/ImagePreview/ImageView';
import styles from './HomePage.module.css';
import noImage from "../../assets/photos/no_image.png"
import SearchBar from '../../components/SearchBar/SearchBar';
import { useFetch } from '../../hooks/useFetch';
import { fetchPopularCategories, fetchTopBusinesses } from '../../util/ApiCalls';
import LoadingWheel from '../../components/LoadingWheel/LoadingWheel';

import classes from "./HomePage.module.css"
import CompactBusinessesTile from '../../components/CompactBusinessTile/CompactBusinessTile';

function SearchPanel() {
    return (
        <div className={classes.searchPanel}>
            <ImageView className images={[noImage, noImage, noImage]} fade />
            <SearchBar className={classes.foreground} />
        </div>
    );
}

function Category({ imageURL, title }) {
    return (
        <button className={classes.categoryButton}>
            <div className={classes.categoryImage}>
                <img src={imageURL} alt={title} />
            </div>
            <div>{title}</div>
        </button>);
}

function CategoriesPanel() {
    const [isFetching, error, categories] = useFetch(
        fetchPopularCategories, []);

    return (
        <div className={classes.categoriesPanel}>
            <h1>Popular Categories</h1>

            {isFetching && <LoadingWheel />}
            {error && <p className={classes.errorMessage}>Error: {error.message}</p>}
            {!isFetching && !error && categories && (
                <div className={classes.categoriesGrid}>
                    {categories.map(category => (
                        <Category
                            key={category.id}
                            imageURL={category.imageURL}
                            title={category.title}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

function TopBusinessesPanel() {
    const [isFetching, error, businesses] = useFetch(
        fetchTopBusinesses, [undefined, undefined, undefined]);

    return (
        <div>
            <h1>Top Businesses</h1>
            {isFetching && <LoadingWheel />}
            {error && <p className={classes.errorMessage}>Error: {error.message}</p>}
            {!isFetching && !error && businesses && (
                <div className={classes.businessesGrid}>
                    {businesses.map((business, index) => (
                        <CompactBusinessesTile businessInformation={business} key={business ? business.id : index} onClick={() => { }} />
                    ))}
                </div>
            )}

        </div>
    );
}

function AboutUsPanel() {
    return <h1>About Us</h1>;
}

export default function HomePage() {
    return <div className={styles.homePage}>
        <SearchPanel />
        <CategoriesPanel />
        <TopBusinessesPanel />
        <AboutUsPanel />

    </div>;
}