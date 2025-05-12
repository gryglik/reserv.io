import styles from './HomePage.module.css';


import SearchPanel from './SearchPanel/SearchPanel';
import CategoriesPanel from './CategoryPanel/CategoryPanel';
import TopBusinessesPanel from './TopBusinessesPanel/TopBusinessesPanel';
import HowItWorksPanel from './HowItWorksPanel/HowItWorksPanel';


export default function HomePage() {
    return <div className={styles.homePage}>
        <SearchPanel />
        <CategoriesPanel />
        <TopBusinessesPanel />
        <HowItWorksPanel />

    </div>;
}