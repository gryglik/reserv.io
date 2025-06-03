import classes from "./SearchBar.module.css";
import { Button, Form, Input } from 'antd';

function SearchBar({ className }) {
    function handleSubmit(event) {
        event.preventDefault();
        console.log("submitted")
    }

    // return (
    //     <form onSubmit={handleSubmit} className={classes.searchBar + " " + className}>
    //         <input type="text" placeholder={"what?"}></input>
    //         <input type="text" placeholder={"where?"}></input>
    //         <input type="date" placeholder={"when?"}></input>
    //         <button type="submit">Search</button>
    //     </form>
    // );

    return (
        <Form name="horizontal_login" layout="inline">
            <Form.Item name="search">
                <Input placeholder="Czego szukasz?" />
            </Form.Item>

            <Form.Item name="where">
                <Input placeholder="Gdzie?" />
            </Form.Item>

            <Form.Item name="when">
                <Input type="date" placeholder="Kiedy?" />
            </Form.Item>

            <Form.Item>
                <Button type="primary" htmlType="submit">
                    Szukaj
                </Button>
            </Form.Item>
        </Form>
    );
}

export default SearchBar;