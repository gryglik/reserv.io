import NavigationLink from "../NavigationLink/NavigationLink";

export default function Navigation() {
    return (<div>
        <NavigationLink path="/" end>home</NavigationLink>
        <NavigationLink path="/search">search</NavigationLink>
        <NavigationLink path="/dashboard">dashboard</NavigationLink>
    </div >);

}