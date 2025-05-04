import { NavLink } from "react-router-dom";
import classes from "./NavigationLink.module.css";

export default function ({ children, path, props }) {
    return (<NavLink
        to={path}
        className={({ isActive }) => isActive ? classes.navigationLink + " " + classes.active : classes.navigationLink}
        {...props}
    > {children}</ NavLink>
    );
}