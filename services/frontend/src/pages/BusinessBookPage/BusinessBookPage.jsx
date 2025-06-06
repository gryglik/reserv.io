import { useSearchParams, useParams } from "react-router-dom";
import BookingForm from "../../components/BookingForm/BookingForm";
import BookingContextProvider from "../../../store/BookingContextProvider";

export default function BusinessBookPage() {
    return <BookingContextProvider>
        <BookingForm />
    </BookingContextProvider>
    // const { businessId } = useParams();
    // const [searchParams, setSearchParams] = useSearchParams();


    // return <h1>BusinessBookPage service={searchParams.get("service")} businessId={businessId} personnelId={searchParams.get("personnel")}</h1>;
}