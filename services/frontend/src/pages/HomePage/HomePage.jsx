import ImageView from '../../components/ImagePreview/ImageView';
import styles from './HomePage.module.css';
import noImage from "../../assets/photos/no_image.png"
import SearchBar from '../../components/SearchBar/SearchBar';
import { useFetch } from '../../hooks/useFetch';
import { fetchPopularCategories } from '../../util/ApiCalls';
import LoadingWheel from '../../components/LoadingWheel/LoadingWheel';

import classes from "./HomePage.module.css"

function SearchPanel() {
    return (
        <div className={classes.searchPanel}>
            <ImageView className images={[noImage, noImage, noImage]} />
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

export default function HomePage() {
    return <div className={styles.homePage}>
        <SearchPanel />
        <CategoriesPanel />
    </div>;
}