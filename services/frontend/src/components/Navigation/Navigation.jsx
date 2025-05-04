import { NavLink } from "react-router-dom";
import NavigationLink from "../NavigationLink/NavigationLink";
import classes from "./Navigation.module.css"

function LogInButton() {
    return (<NavLink to="/log-in" >Log In</NavLink>);
}

function SignInButton() {
    return (<NavLink to="/sign-up">Sign In</NavLink>);
}

export default function Navigation() {
    return (<div className={classes.navigation}>
        <NavigationLink path="/" end>home</NavigationLink>
        <NavigationLink path="/search">search</NavigationLink>
        <NavigationLink path="/dashboard">dashboard</NavigationLink>
        <LogInButton />
        <SignInButton />
    </div >);

}