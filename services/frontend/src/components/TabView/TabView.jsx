import classes from "./TabView.module.css"

import { useState } from "react";

export default function TabView({ className, tabsAndContents }) {
    const tabs = tabsAndContents.map(item => item.tab);
    const contents = tabsAndContents.map(item => item.content);

    const [currentTabIndex, setCurrentTabIndex] = useState(0);

    return (
        <div className={classes.tabView + " " + className}>
            <Tabs
                tabs={tabs}
                currentTabIndex={currentTabIndex}
                setCurrentTabIndex={setCurrentTabIndex}
            />
            {contents[currentTabIndex]}
        </div>
    );
}

function Tabs({ tabs, currentTabIndex, setCurrentTabIndex }) {
    return (
        <div className={classes.tabs}>
            {
                tabs.map((tabTitle, tabIdx) => {
                    const isThisTabActive = (tabIdx === currentTabIndex);
                    const className = `${classes.tabButton}${isThisTabActive ? ` ${classes.ActiveTabButton}` : ""}`;

                    return (
                        <button
                            className={className}
                            onClick={() => setCurrentTabIndex(tabIdx)}
                        >
                            {tabTitle}
                        </button>)
                })
            }
        </div>

    );
}

