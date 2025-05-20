import { useSearchParams, useParams } from "react-router-dom";
import BookingForm from "../../components/BookingForm/BookingForm";

export default function BusinessBookPage() {
    return <BookingForm />;
    // const { businessId } = useParams();
    // const [searchParams, setSearchParams] = useSearchParams();


    // return <h1>BusinessBookPage service={searchParams.get("service")} businessId={businessId} personnelId={searchParams.get("personnel")}</h1>;
}