import { useSearchParams, useParams } from "react-router-dom";
import BookingForm from "../../components/BookingForm/BookingForm";
import BookingContextProvider from "../../../store/BookingContextProvider";
import HorizontalScroll from "../../components/HorizontalScroll/HorizontalScroll";
import { fetchAvailabilityForWeek } from "../../util/ApiCalls";

export default function BusinessBookPage() {
    return <BookingForm businessId={1} serviceId={1} personelId={1} />;
}

