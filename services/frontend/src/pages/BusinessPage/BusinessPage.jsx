import { useParams } from "react-router-dom";


export default function BusinessPage() {
    const { businessId } = useParams();


    return <h1>business page businessId={businessId}</h1>;
}