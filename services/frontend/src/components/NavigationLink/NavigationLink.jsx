import { NavLink } from "react-router-dom";
import classes from "./NavigationLink.module.css";

export default function ({ children, path, props, end = false }) {
    return (<NavLink
        to={path}
        end={end}
        className={({ isActive }) => isActive ? classes.navigationLink + " " + classes.active : classes.navigationLink}
        {...props}
    > {children}</ NavLink>
    );
}