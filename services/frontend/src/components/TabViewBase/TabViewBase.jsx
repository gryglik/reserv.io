import { useState } from "react";

export default function TabView({ tabsClassName, tabViewClassName, buttonClass, buttonActiveClass, tabsAndContents }) {
    const tabs = tabsAndContents.map(item => item.tab);
    const contents = tabsAndContents.map(item => item.content);

    const [currentTabIndex, setCurrentTabIndex] = useState(0);

    return (
        <div className={tabViewClassName}>
            <Tabs
                tabs={tabs}
                currentTabIndex={currentTabIndex}
                setCurrentTabIndex={setCurrentTabIndex}
                tabsClassName={tabsClassName}
                buttonActiveClass={buttonActiveClass}
                buttonClass={buttonClass}
            />
            {contents[currentTabIndex]}
        </div>
    );
}

function Tabs({ tabs, currentTabIndex, tabsClassName, buttonActiveClass, buttonClass, setCurrentTabIndex }) {
    return (
        <div className={tabsClassName}>
            {
                tabs.map((tabTitle, tabIdx) => {
                    const isThisTabActive = (tabIdx === currentTabIndex);
                    const className = `${buttonClass}${isThisTabActive ? ` ${buttonActiveClass}` : ""}`;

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

