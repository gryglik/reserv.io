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

function Category({ category }) {
    return (
        <button className={classes.categoryButton}>
            {category && <>
                <div className={classes.categoryImage}>
                    <img src={category.imageURL} alt={category.title} />
                </div>
                <div>{category.title}</div>
            </>}

        </button>);
}

function CategoriesPanel() {
    const [isFetching, error, categories] = useFetch(
        fetchPopularCategories, [undefined, undefined, undefined]);

    return (
        <div className={classes.categoriesPanel}>
            <h1>Popular Categories</h1>

            {error && <p className={classes.errorMessage}>Error: {error.message}</p>}
            {!error && categories && (
                <div className={classes.categoriesGrid}>
                    {categories.map((category, index) => (
                        <Category
                            key={category ? category.id : index}
                            category={category}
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

            <div className={classes.businessesGrid}>
                {businesses.map((business, index) => (
                    <CompactBusinessesTile businessInformation={business} key={business ? business.id : index} onClick={() => { }} />
                ))}
            </div>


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