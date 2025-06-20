import { useState } from "react";

export default function TabView({ tabViewClassName, tabsWithHeaderClassName, tabsClassName, tabsContentClassName, tabsHeaderContent, tabsAndContents }) {
    const tabs = tabsAndContents.map(item => item.tab);
    const contents = tabsAndContents.map(item => item.content);

    const [currentTabIndex, setCurrentTabIndex] = useState(0);

    return (
        <div className={tabViewClassName}>
            <div className={tabsWithHeaderClassName}>
                {tabsHeaderContent}
                <Tabs
                    tabs={tabs}
                    currentTabIndex={currentTabIndex}
                    setCurrentTabIndex={setCurrentTabIndex}
                    tabsClassName={tabsClassName}
                />
            </div>

            <div className={tabsContentClassName}>
                {contents[currentTabIndex]}
            </div>

        </div>
    );
}

function Tabs({ tabs, currentTabIndex, tabsClassName, setCurrentTabIndex }) {
    return (
        <div className={tabsClassName}>
            {
                tabs.map((tabTitle, tabIdx) => {
                    const isThisTabActive = (tabIdx === currentTabIndex);

                    return (
                        <button
                            className={isThisTabActive ? `active` : ""}
                            onClick={() => setCurrentTabIndex(tabIdx)}
                        >
                            {tabTitle}
                        </button>)
                })
            }
        </div>

    );
}
