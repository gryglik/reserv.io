import { useSearchParams, useParams } from "react-router-dom";

export default function BusinessBookPage() {
    const { businessId } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();


    return <h1>BusinessBookPage service={searchParams.get("service")} businessId={businessId} personnelId={searchParams.get("personnel")}</h1>;
}