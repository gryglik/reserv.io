import classes from "./SearchBar.module.css";

function SearchBar({ className }) {
    function handleSubmit(event) {
        event.preventDefault();
        console.log("submitted")
    }

    return (
        <form onSubmit={handleSubmit} className={classes.searchBar + " " + className}>
            <input type="text" placeholder={"what?"}></input>
            <input type="text" placeholder={"where?"}></input>
            <input type="date" placeholder={"when?"}></input>
            <button className="primary" type="submit">Search</button>
        </form>
    );
}

export default SearchBar;