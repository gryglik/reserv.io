import { NavLink } from "react-router-dom";
import NavigationLink from "../NavigationLink/NavigationLink";
import classes from "./Navigation.module.css"

function LogInButton() {
    return (<NavLink className={classes.logInButton} to="/log-in" >Log In</NavLink>);
}

function SignUpButton() {
    return (<NavLink className={classes.signUpButton} to="/sign-up">Sign In</NavLink>);
}

function Logo() {
    return <h6>reserv.io</h6>
}

export default function Navigation() {
    return (<div className={classes.navigation}>
        <Logo />
        <div className={classes.divOfLinks}>
            <NavigationLink path="/" end>home</NavigationLink>
            <NavigationLink path="/search">search</NavigationLink>
            <NavigationLink path="/dashboard">dashboard</NavigationLink>
            <LogInButton />
            <SignUpButton />
        </div>
    </div >);

}