import classes from "./TabView.module.css"

import TabViewBase from "../TabViewBase/TabViewBase";

export default function TabView({ className, tabsClassName, tabsContentClassName, tabsAndContents }) {
    return <TabViewBase
        tabViewClassName={`${className}`}
        tabsClassName={tabsClassName}
        tabsContentClassName={tabsContentClassName}
        tabsAndContents={tabsAndContents}

    />
}
