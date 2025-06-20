import CompactTile from '../../../components/CompactTile/CompactTile';
import { fetchPopularCategories } from '../../../util/ApiCalls';
import { useFetch } from '../../../hooks/useFetch';
import classes from './CategoryPanel.module.css';

function Category({ category }) {
    const isContentLoading = !category;

    return (
        <CompactTile isLoading={isContentLoading}>
            <button className={classes.category}>
                {category && <>
                    <div className={classes.categoryImageFrame}>
                        <img src={category.image_url} alt={category.title} />
                    </div>
                    <div className={classes.categoryTitle}>{category.name}</div>
                </>}
            </button>
        </CompactTile>
    );
}

export default function CategoriesPanel() {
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
                            key={category ? category.name : index}
                            category={category}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
