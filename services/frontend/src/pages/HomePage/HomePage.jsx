import styles from './HomePage.module.css';


import SearchPanel from './SearchPanel/SearchPanel';
import CategoriesPanel from './CategoryPanel/CategoryPanel';
import TopBusinessesPanel from './TopBusinessesPanel/TopBusinessesPanel';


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