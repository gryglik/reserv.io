import classes from "./TabView.module.css"

import TabViewBase from "../TabViewBase/TabViewBase";

export default function TabView({ className, tabsAndContents }) {
    return <TabViewBase
        tabsClassName={classes.tabs}
        tabViewClassName={`${classes.tabView} ${className}`}
        buttonClass={classes.tabButton}
        buttonActiveClass={classes.tabButtonActive}
        tabsAndContents={tabsAndContents}
    />
}

