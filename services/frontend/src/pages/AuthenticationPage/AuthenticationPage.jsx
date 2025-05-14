import AuthenticationForm from "../../components/AuthenticationForm/AuthenticationForm";

export default function AuthenticationPage() {
    return (<AuthenticationForm />);
}

export async function action({ request }) {
    redirect('/');
}